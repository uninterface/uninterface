import {
  computed,
  inject,
  onActivated,
  onDeactivated,
  onScopeDispose,
  shallowRef,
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
  const rejection = shallowRef<string | null>(null),
    pending = shallowRef(false)
  let generation = 0
  let active = true
  const field = computed(() => context?.value.field)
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
    () => {
      invalidate()
      rejection.value = null
    },
    { flush: 'sync' },
  )
  const unavailable = computed(() => binding.value.disabled || !!props.readonly)
  watch(
    unavailable,
    (blocked) => {
      if (blocked) invalidate()
    },
    { flush: 'sync' },
  )
  function invalidate() {
    generation++
    pending.value = false
  }
  // A view may return before its previous validator settles.
  function deactivate() {
    active = false
    invalidate()
  }
  onActivated(() => {
    active = true
  })
  onDeactivated(deactivate)
  onScopeDispose(deactivate)
  function canAcquire() {
    return active && !unavailable.value
  }
  function isCurrent(token: number) {
    return token === generation && canAcquire()
  }
  async function writeFile(value: UiFileDescriptor<File> | null) {
    const owner = field.value
    if (!owner) {
      emit('update:file', value)
      return
    }
    const written = owner.set(value)
    // The synchronous draft write invalidates acquisition. Validate that draft
    // only while it still belongs to the same available view and field.
    const writtenGeneration = generation
    await written
    if (isCurrent(writtenGeneration) && field.value === owner)
      await owner.validate()
  }
  function reject(issue: string) {
    rejection.value = issue
    emit('file-rejected', issue)
  }
  async function select(files: readonly File[]) {
    if (!canAcquire()) return
    if (files.length !== 1) {
      invalidate()
      reject(messages.value.singleFile)
      return
    }
    const token = ++generation,
      candidate = createUiFileDescriptorFromFile(files[0]!)
    pending.value = true
    try {
      const issue = await props.validateFile?.(candidate)
      if (!isCurrent(token)) return
      if (issue) {
        reject(issue)
        return
      }
      const owner = field.value
      const result = owner
        ? await fieldValidation(owner).inspect(candidate)
        : undefined
      if (!isCurrent(token)) return
      if (result && !result.ok) {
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
          if (isCurrent(token)) reject(i18n.text(result.issue))
        } finally {
          if (retained) retained.release()
        }
        return
      }
      rejection.value = null
      await writeFile(candidate)
    } catch (error) {
      if (isCurrent(token))
        reject(
          error instanceof Error ? error.message : messages.value.fileRejected,
        )
    } finally {
      if (token === generation) pending.value = false
    }
  }
  async function clear() {
    if (!canAcquire()) return
    invalidate()
    rejection.value = null
    await writeFile(null)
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
