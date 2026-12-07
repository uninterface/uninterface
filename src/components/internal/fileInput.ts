import {
  createUiAtomicSnapshot,
  reportObserverError,
} from '../../state/atomic-snapshot'
import {
  computed,
  inject,
  onActivated,
  onDeactivated,
  onScopeDispose,
  useAttrs,
  useId,
  watch,
} from 'vue'
import { fieldKey, controlBinding } from '../../controls/context'
import { fieldValidation } from '../../controls/field'
import {
  createUiFileDescriptorFromFile,
  type UiFileDescriptor,
} from '../../files/control'
import { useUiI18n } from '../../i18n/context'
import { retainCoreMessages } from '../../i18n/control'
import { useMessages } from '../../i18n/messages'
import { corePackForMessage } from '../../i18n/packs'
export interface FileInputProps {
  file?: UiFileDescriptor<File> | null
  disabled?: boolean
  readonly?: boolean
  accept?: string
  capture?: 'user' | 'environment'
  validateFile?: (
    file: UiFileDescriptor<File>,
  ) => string | null | Promise<string | null>
}
export function useFileInput(
  props: FileInputProps,
  emit: {
    (event: 'update:file', value: UiFileDescriptor<File> | null): void
    (event: 'file-rejected', value: string): void
  },
) {
  const context = inject(fieldKey, undefined),
    id = useId(),
    attrs = useAttrs(),
    i18n = useUiI18n(),
    messages = useMessages('files')
  const field = computed(() => context?.value.field)
  type Attempt = {
    owner: typeof field.value
    draft: unknown
    revision?: number
    candidate: UiFileDescriptor<File> | null
  }
  type Acquisition = {
    active: boolean
    attempt?: Attempt
    rejection: string | null
    completed?: Attempt
  }
  const acquisition = createUiAtomicSnapshot<Acquisition>({
    active: true,
    rejection: null,
  })
  const pending = computed(() => !!acquisition.read().attempt)
  const rejection = computed(() => acquisition.read().rejection)
  function publish(
    update: (state: Readonly<Acquisition>) => Acquisition | undefined,
  ) {
    try {
      return acquisition.commit(update)
    } catch (error) {
      reportObserverError(error)
      return false
    }
  }
  const file = computed(() => field.value?.state.input ?? props.file ?? null)
  const binding = computed(() =>
    context
      ? controlBinding(context.value, props.disabled)
      : {
          id,
          disabled: Boolean(props.disabled),
          invalid: !!rejection.value,
          validating: pending.value,
        },
  )
  watch(
    () => [props.file, attrs.multiple, attrs.webkitdirectory],
    () => {
      if (context && props.file !== undefined)
        throw new Error(
          'File input accepts field ownership or v-model:file, not both.',
        )
      if (attrs.multiple !== undefined || attrs.webkitdirectory !== undefined)
        throw new Error(
          'File inputs are single-file; multiple and directories are unsupported.',
        )
    },
    { immediate: true },
  )
  watch(
    [field, file, () => field.value?.state.revision],
    () =>
      publish((state) => ({
        ...state,
        attempt: undefined,
        rejection: null,
        completed: undefined,
      })),
    { flush: 'sync' },
  )
  const unavailable = computed(() => binding.value.disabled || !!props.readonly)
  watch(
    unavailable,
    (blocked) => {
      if (blocked)
        publish((state) => ({
          ...state,
          attempt: undefined,
          completed: undefined,
        }))
    },
    { flush: 'sync' },
  )
  // A view may return before its previous validator settles.
  const deactivate = () =>
    publish((state) => ({
      ...state,
      active: false,
      attempt: undefined,
      completed: undefined,
    }))
  onActivated(() => publish((state) => ({ ...state, active: true })))
  onDeactivated(deactivate)
  onScopeDispose(deactivate)

  function canAcquire() {
    return acquisition.read().active && !unavailable.value
  }
  function matches(attempt: Attempt) {
    return (
      canAcquire() &&
      field.value === attempt.owner &&
      attempt.draft === file.value &&
      attempt.revision === field.value?.state.revision
    )
  }
  function isCurrent(attempt: Attempt) {
    return matches(attempt) && acquisition.read().attempt === attempt
  }
  function capture(candidate: Attempt['candidate']): Attempt {
    return {
      candidate,
      owner: field.value,
      draft: file.value,
      revision: field.value?.state.revision,
    }
  }
  async function write(attempt: Attempt, current: () => boolean) {
    if (!current()) return
    if (!attempt.owner) {
      emit('update:file', attempt.candidate)
      return
    }
    const written = fieldValidation(attempt.owner).setDraft(
      attempt.candidate,
      current,
    )
    if (!written) return
    await written.pending
    if (written.isCurrent() && canAcquire() && field.value === attempt.owner)
      await attempt.owner.validate()
  }
  function reject(attempt: Attempt, issue: string) {
    publish(() => ({ active: true, rejection: issue, completed: attempt }))
    if (acquisition.read().completed === attempt && matches(attempt))
      emit('file-rejected', issue)
  }
  async function select(files: readonly File[]) {
    if (!canAcquire()) return
    if (files.length !== 1) {
      reject(capture(null), messages.value.singleFile)
      return
    }
    const candidate = createUiFileDescriptorFromFile(files[0]!)
    const attempt = capture(candidate)
    if (!matches(attempt)) return
    const claimed = publish((state) => ({
      ...state,
      attempt,
      completed: undefined,
    }))
    if (!claimed && isCurrent(attempt))
      publish((state) => ({ ...state, attempt: undefined }))
    if (!isCurrent(attempt)) return

    let issue: string | null | undefined
    try {
      issue = await props.validateFile?.(candidate)
      if (!isCurrent(attempt)) return
      if (!issue && attempt.owner) {
        const result = await fieldValidation(attempt.owner).inspect(
          candidate,
          () => isCurrent(attempt),
        )
        if (!isCurrent(attempt)) return
        if (!result.ok) {
          const pack =
            typeof result.issue === 'string'
              ? undefined
              : corePackForMessage(result.issue)
          const retained =
            pack &&
            !Object.hasOwn(i18n.state.value.resolved, `uninterface.${pack}`) &&
            retainCoreMessages.get(i18n)!([pack])
          try {
            if (retained) await retained.ready
            if (isCurrent(attempt)) issue = i18n.text(result.issue)
          } finally {
            if (retained) retained.release()
          }
        }
      }
    } catch (error) {
      issue =
        error instanceof Error ? error.message : messages.value.fileRejected
    }
    if (!isCurrent(attempt)) return
    if (issue) return reject(attempt, issue)
    await finishWrite(attempt)
  }
  async function finishWrite(attempt: Attempt) {
    publish((state) => ({
      ...state,
      attempt: undefined,
      rejection: null,
      completed: attempt,
    }))
    await write(
      attempt,
      () => matches(attempt) && acquisition.read().completed === attempt,
    )
  }
  async function clear() {
    if (!canAcquire()) return
    await finishWrite(capture(null))
  }
  return {
    label: computed(
      () => context?.value.label ?? String(attrs['aria-label'] ?? ''),
    ),
    file,
    binding,
    rejection,
    pending,
    select,
    clear,
  }
}
