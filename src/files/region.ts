import {
  prepareLifetime,
  type UiLifetimeParticipation,
} from '../controls/participation'
import { effectScope, toRaw, watch } from 'vue'
import type { UiButtonBinding } from '../bindings/button'
import {
  fieldValidation,
  publishFieldValues,
  type UiFieldControl,
} from '../controls/field'
import { EditingState, runEditingEffects } from '../controls/editing-state'
import { reportObserverError } from '../state/atomic-snapshot'
import { copy } from '../controls/value'
import {
  createUiFileDescriptorFromFile,
  type UiFileDescriptor,
  type UiUploadController,
  type UiUploadTask,
} from './control'
import type {
  UiUploadAcquisitionGuard,
  UiUploadDestination,
  UiUploadFailureStage,
  UiUploadIssue,
  UiUploadOutcome,
  UiUploadRegionBinding,
  UiUploadRegionControl,
  UiUploadRegionOptions,
  UiUploadRegionPhase,
  UiUploadProgressBinding,
} from './region-types'

const owners = new WeakMap<UiUploadRegionBinding, UiFieldControl<any> | null>()
const fieldOwners = new WeakMap<UiFieldControl<any>, object>()
/** Private logical field association; backend views never inspect field controls. */
export function uploadRegionField(binding: UiUploadRegionBinding) {
  return owners.get(toRaw(binding))
}
const message = (key: string): UiUploadIssue => ({
  namespace: 'uninterface',
  key,
})
let sequence = 0

export function createUiUploadRegionControl<H, M = unknown>(
  options: UiUploadRegionOptions & {
    uploadController: UiUploadController<H, M>
    destination: UiUploadDestination<H, M>
  } & UiLifetimeParticipation<UiUploadRegionControl<NoInfer<H>, NoInfer<M>>>,
): UiUploadRegionControl<H, M>
export function createUiUploadRegionControl(
  options: UiUploadRegionOptions & {
    uploadController?: never
    destination: UiUploadDestination<File>
    retry?: never
  } & UiLifetimeParticipation<UiUploadRegionControl<File>>,
): UiUploadRegionControl<File>
export function createUiUploadRegionControl<H, M = unknown>(
  options: UiUploadRegionOptions & {
    uploadController?: UiUploadController<H, M>
    destination: UiUploadDestination<H, M>
  } & UiLifetimeParticipation<UiUploadRegionControl<NoInfer<H>, NoInfer<M>>>,
): UiUploadRegionControl<H, M> {
  const participation = prepareLifetime<UiUploadRegionControl<H, M>>(options)
  const destination = options.destination
  if (
    !destination ||
    !!destination.field === (typeof destination.receive === 'function')
  )
    throw new Error(
      'Upload region requires exactly one destination: field or receive.',
    )
  if (!options.uploadController && options.retry !== undefined)
    throw new Error('Selection-only acquisition has no upload retry.')
  const field = destination.field
  const owner = {}
  if (field && fieldOwners.has(toRaw(field)))
    throw new Error('A field already has an upload-region workflow.')
  const fieldSession = field && fieldValidation(field)
  if (field) fieldOwners.set(toRaw(field), owner)
  const id = ++sequence
  const scope = effectScope(true)
  type Attempt = {
    abort: AbortController
    result: Promise<UiUploadOutcome<H, M>>
    finish(value: UiUploadOutcome<H, M>): void
    guard?: UiUploadAcquisitionGuard
    fieldRevision?: number
    fieldLease?: object
  }
  type RegionRecord = {
    phase: UiUploadRegionPhase
    candidate: UiFileDescriptor<File> | null
    task: UiUploadTask<H, M> | null
    retryFile: UiFileDescriptor<File> | null
    pendingResult: UiFileDescriptor<H, M> | null
    issue: UiUploadIssue | null
    failureStage: UiUploadFailureStage | null
    revision: number
    active?: Attempt
    deliveryId?: string
    writeBatch?: object
  }
  const cleared = { issue: null, failureStage: null }
  const empty = {
    ...cleared,
    candidate: null,
    task: null,
    retryFile: null,
    pendingResult: null,
  }
  const publication = new EditingState<RegionRecord>({
    ...empty,
    phase: 'ready',
    revision: 0,
  })
  const detach = fieldSession
    ? publication.attach(fieldSession.publication)
    : () => {}
  const data = () => publication.read()
  const receiver = destination.receive
  const file = () => field?.state.input ?? null
  const phase = () =>
    data().phase === 'ready' && file() ? 'occupied' : data().phase
  const busy = () => !!data().active
  const disabled = () =>
    data().phase === 'disposed' ||
    participation?.ending ||
    !!options.disabled?.() ||
    !!field?.state.effectiveDisabled
  const editable = () => !disabled() && !options.readonly?.()
  const ownsDestination = () =>
    options.destination === destination &&
    (field
      ? destination.field === field && fieldOwners.get(toRaw(field)) === owner
      : destination.receive === receiver)
  const canAcquire = () =>
    editable() &&
    ownsDestination() &&
    !busy() &&
    !file() &&
    !data().pendingResult
  const cancellable = (value: RegionRecord) =>
    (value.phase === 'uploading' &&
      (!value.task ||
        ['queued', 'uploading'].includes(value.task.state.status))) ||
    (value.task?.state.status === 'cancelled' && !!value.active) ||
    (value.task?.state.status === 'failed' && value.failureStage === 'upload')
  function canCancel(target = data()) {
    const stillCancellable = () => {
      const current = data()
      return (
        current.active === target.active &&
        current.task === target.task &&
        cancellable(current)
      )
    }
    if (!cancellable(target) || disabled() || !stillCancellable()) return false
    // The guard can disable the control or retire the target synchronously.
    return options.canCancel?.() !== false && !disabled() && stillCancellable()
  }
  const canRetry = () => !!options.retry && !!data().retryFile && canAcquire()
  const canRetryDelivery = () =>
    editable() &&
    ownsDestination() &&
    !busy() &&
    !!data().pendingResult &&
    !file()
  const canRemove = () =>
    editable() && ownsDestination() && !busy() && !!field && !!file()
  const blocked = () =>
    Promise.resolve<UiUploadOutcome<H, M>>({ status: 'blocked' })
  const draftChange = { origin: 'programmatic', parts: ['upload'] } as const
  function publish(next: RegionRecord, notify = false, after?: () => void) {
    try {
      return publication.publish((records) => {
        publication.stage(records, next)
        if (notify) fieldSession?.stageDraftChange(records, draftChange)
      }, after)
    } catch (error) {
      reportObserverError(error)
      return false
    }
  }
  function retire(
    previous: RegionRecord,
    status: 'superseded' | 'cancelled',
    keep: Partial<RegionRecord> = {},
    cleanup?: () => void,
    notify = true,
  ) {
    publish(
      {
        ...empty,
        phase: 'ready',
        revision: previous.revision + 1,
        ...keep,
      },
      notify,
      () =>
        runEditingEffects([
          ...(cleanup ? [cleanup] : []),
          () => previous.active?.abort.abort(),
          () => previous.task?.cancel(),
          () => previous.active?.finish({ status }),
        ]),
    )
  }
  function owns(attempt: Attempt) {
    return data().active === attempt
  }
  function sameDraft(attempt: Attempt) {
    return (
      owns(attempt) &&
      ownsDestination() &&
      fieldSession?.publication.lease === attempt.fieldLease &&
      field?.state.revision === attempt.fieldRevision &&
      !file()
    )
  }
  function permitted(attempt: Attempt) {
    if (!sameDraft(attempt)) return false
    if (!editable() || !sameDraft(attempt)) return false
    // A view guard can change control restrictions without replacing the draft.
    return (
      !attempt.guard ||
      (attempt.guard.available() &&
        sameDraft(attempt) &&
        editable() &&
        sameDraft(attempt))
    )
  }
  function claim(next: RegionRecord, guard?: UiUploadAcquisitionGuard) {
    let finish!: (outcome: UiUploadOutcome<H, M>) => void
    const result = new Promise<UiUploadOutcome<H, M>>((resolve) => {
      finish = resolve
    })
    const attempt: Attempt = {
      result,
      finish,
      abort: new AbortController(),
      guard,
      fieldRevision: field ? field.state.revision + 1 : undefined,
      fieldLease: fieldSession?.publication.lease,
    }
    const claimed = publish(
      { ...next, revision: next.revision + 1, active: attempt },
      true,
    )
    if (!claimed) settle(attempt, { status: 'blocked' })
    return attempt
  }
  function settle(
    attempt: Attempt,
    outcome: UiUploadOutcome<H, M>,
    update: Partial<RegionRecord> = {},
  ) {
    if (!owns(attempt)) return
    const previous = data()
    publish(
      {
        ...previous,
        phase: 'ready',
        active: undefined,
        candidate: null,
        revision: previous.revision + 1,
        ...update,
      },
      true,
      () => attempt.finish(outcome),
    )
  }
  function fail(
    attempt: Attempt,
    error: unknown,
    stage: UiUploadFailureStage,
    retryFile = data().retryFile,
  ) {
    if (!owns(attempt)) return
    if (!sameDraft(attempt)) return retire(data(), 'superseded')
    const fallback = message(
      stage === 'validation'
        ? 'fileRejected'
        : stage === 'upload'
          ? 'uploadFailed'
          : 'uploadDeliveryFailed',
    )
    let issue = fallback
    try {
      issue = options.describeError?.(error, stage) ?? fallback
    } catch {
      issue = message('uploadFailed')
    }
    if (!owns(attempt)) return
    if (!sameDraft(attempt)) return retire(data(), 'superseded')
    try {
      if (!permitted(attempt)) {
        if (!owns(attempt)) return
        if (!sameDraft(attempt)) return retire(data(), 'superseded')
        if (stage === 'validation')
          return settle(attempt, { status: 'blocked' })
        // Retain a transferred result for explicit recovery after permissions return.
        issue = fallback
      }
    } catch {
      if (!owns(attempt)) return
      if (!sameDraft(attempt)) return retire(data(), 'superseded')
      issue = fallback
    }
    settle(
      attempt,
      { status: 'failed', stage, issue },
      {
        phase: stage === 'delivery' ? 'delivery-failed' : 'ready',
        issue,
        failureStage: stage,
        retryFile,
      },
    )
  }
  function checkDispatch(attempt: Attempt, stage: UiUploadFailureStage) {
    if (permitted(attempt)) return true
    if (owns(attempt)) {
      if (!sameDraft(attempt)) retire(data(), 'superseded')
      else if (stage === 'delivery')
        fail(attempt, new Error('Destination is unavailable.'), stage)
      else
        settle(
          attempt,
          { status: 'blocked' },
          stage === 'upload' ? { task: null } : undefined,
        )
    }
    return false
  }
  function deliver(attempt: Attempt) {
    if (!owns(attempt)) return
    const previous = data()
    const result = previous.pendingResult!
    try {
      if (!checkDispatch(attempt, 'delivery')) return
      const outcome = { status: 'completed', file: result } as const
      if (fieldSession) {
        const plan = fieldSession.prepareSet(result)
        try {
          if (!checkDispatch(attempt, 'delivery')) return
          const completed: RegionRecord = {
            ...data(),
            ...cleared,
            phase: 'ready',
            active: undefined,
            candidate: null,
            pendingResult: null,
            retryFile: null,
            revision: data().revision + 1,
          }
          const batch = {}
          let published = false
          try {
            const accepted = publishFieldValues(
              publication,
              [plan],
              (records) => {
                publication.stage(records, { ...completed, writeBatch: batch })
              },
              () => {
                published = true
                attempt.finish(outcome)
              },
              batch,
            )
            if (!accepted) {
              if (owns(attempt)) retire(data(), 'superseded')
              return
            }
          } catch (error) {
            if (!published) throw error
            reportObserverError(error)
          }
          if (
            data().writeBatch === batch &&
            ownsDestination() &&
            fieldSession.publication.lease === attempt.fieldLease
          )
            void fieldSession.refreshDraft(batch).catch(reportObserverError)
        } finally {
          plan.discard()
        }
      } else {
        const value = copy(result)
        if (!checkDispatch(attempt, 'delivery')) return
        const received: unknown = receiver!(value, {
          deliveryId: previous.deliveryId!,
        })
        if (!owns(attempt)) return
        if (received !== undefined) {
          if (
            received &&
            typeof (received as PromiseLike<unknown>).then === 'function'
          )
            void Promise.resolve(received).catch(() => {})
          throw new Error('Upload receive must return undefined synchronously.')
        }
        // A successful receiver may update permissions for future requests.
        // Settlement still belongs to the current delivery.
        if (sameDraft(attempt))
          settle(attempt, outcome, {
            ...cleared,
            pendingResult: null,
            retryFile: null,
            deliveryId: undefined,
          })
        else if (owns(attempt)) retire(data(), 'superseded')
      }
    } catch (error) {
      fail(attempt, error, 'delivery')
    }
  }
  async function transfer(attempt: Attempt, candidate: UiFileDescriptor<File>) {
    let stage: UiUploadFailureStage = 'validation'
    try {
      if (!checkDispatch(attempt, stage)) return
      const issue = await options.validateFile?.(candidate, {
        signal: attempt.abort.signal,
      })
      if (!checkDispatch(attempt, stage)) return
      if (issue)
        return settle(attempt, { status: 'rejected', issue }, { issue })

      const uploads = options.uploadController
      const deliveryId = `upload-region-${id}-${data().revision}`
      let result: UiFileDescriptor<H, M>
      if (uploads) {
        stage = 'upload'
        const uploading = publish({
          ...data(),
          phase: 'uploading',
          task: null,
          retryFile: null,
          deliveryId,
        })
        if (!uploading) return settle(attempt, { status: 'blocked' })
        if (!checkDispatch(attempt, stage)) return
        const task = uploads.upload(candidate)
        if (!owns(attempt)) return task.cancel()
        publish({ ...data(), task })
        if (!checkDispatch(attempt, stage)) {
          task.cancel()
          return
        }
        try {
          result = await task.result
        } catch (error) {
          if (!owns(attempt)) return
          const retryFile = options.retry ? candidate : null
          if (task.state.status === 'cancelled')
            return settle(
              attempt,
              { status: 'cancelled' },
              { task: null, retryFile },
            )
          return fail(attempt, error, stage, retryFile)
        }
      } else {
        result = candidate as unknown as UiFileDescriptor<H, M>
      }
      if (!owns(attempt)) return
      const delivering = publish({
        ...data(),
        phase: 'delivering',
        deliveryId,
        pendingResult: result,
        retryFile: null,
      })
      if (!delivering)
        return settle(
          attempt,
          { status: 'blocked' },
          { phase: 'delivery-failed' },
        )
      deliver(attempt)
    } catch (error) {
      fail(attempt, error, stage)
    }
  }
  function acquireCandidate(
    previous: RegionRecord,
    candidate: UiFileDescriptor<File>,
    guard?: UiUploadAcquisitionGuard,
  ) {
    if (data() !== previous) return blocked()
    const attempt = claim(
      {
        ...previous,
        ...cleared,
        phase: 'validating',
        candidate,
        task: null,
      },
      guard,
    )
    void transfer(attempt, candidate).catch(reportObserverError)
    return attempt.result
  }
  function acquire(files: readonly File[], guard?: UiUploadAcquisitionGuard) {
    const previous = data()
    if (
      !canAcquire() ||
      (guard &&
        (guard.revision !== previous.revision ||
          !guard.available() ||
          !canAcquire())) ||
      data() !== previous
    )
      return blocked()
    if (files.length !== 1 || files.some((file) => !!file.webkitRelativePath)) {
      const issue = message('singleFile')
      if (data() !== previous) return blocked()
      publish({
        ...previous,
        issue,
        failureStage: null,
        revision: previous.revision + 1,
      })
      return Promise.resolve<UiUploadOutcome<H, M>>({
        status: 'rejected',
        issue,
      })
    }
    return acquireCandidate(
      previous,
      createUiFileDescriptorFromFile(files[0]!),
      guard,
    )
  }
  function retry() {
    const previous = data()
    return previous.retryFile && canRetry()
      ? acquireCandidate(previous, previous.retryFile)
      : blocked()
  }
  function retryDelivery() {
    const previous = data()
    if (!canRetryDelivery() || data() !== previous) return blocked()
    const attempt = claim({ ...previous, ...cleared, phase: 'delivering' })
    deliver(attempt)
    return attempt.result
  }
  function cancel() {
    const target = data()
    const retryFile = target.active && options.retry ? target.candidate : null
    if (!canCancel(target)) return false
    retire(data(), 'cancelled', { retryFile })
    return true
  }
  async function remove() {
    const previous = data()
    if (!canRemove() || data() !== previous || !fieldSession) return false
    const plan = fieldSession.prepareSet(null)
    try {
      if (!canRemove() || data() !== previous) return false
      const batch = {}
      if (
        !publishFieldValues(
          publication,
          [plan],
          (records) => {
            publication.stage(records, {
              ...empty,
              phase: 'ready',
              revision: previous.revision + 1,
              writeBatch: batch,
            })
          },
          undefined,
          batch,
        )
      )
        return false
      if (data().writeBatch === batch && ownsDestination())
        await fieldSession.refreshDraft(batch)
      return true
    } finally {
      plan.discard()
    }
  }
  function releaseResult() {
    const previous = data()
    if (!canRetryDelivery() || data() !== previous) return false
    retire(previous, 'superseded')
    return true
  }
  const button = (
    allowed: () => boolean,
    invoke: () => unknown,
  ): UiButtonBinding =>
    Object.freeze({
      target: 'button',
      type: 'button',
      loading: false,
      get disabled() {
        return !allowed()
      },
      async activate() {
        // Each operation captures its own target before checking authored guards.
        await invoke()
      },
    })
  const cancelButton = button(canCancel, cancel),
    retryButton = button(canRetry, retry),
    retryDeliveryButton = button(canRetryDelivery, retryDelivery),
    removeButton = button(canRemove, remove)
  const progress: UiUploadProgressBinding = Object.freeze({
    target: 'upload-progress',
    get status() {
      return (
        data().task?.state.status ??
        (data().retryFile && !busy() ? 'cancelled' : 'idle')
      )
    },
    get fileName() {
      return data().task?.state.file.name ?? data().retryFile?.name ?? null
    },
    get progress() {
      return data().task?.state.progress ?? null
    },
    get issue() {
      return data().failureStage === 'upload' ? data().issue : null
    },
    cancelButton: options.uploadController ? cancelButton : null,
    retryButton: options.retry ? retryButton : null,
  })
  const region: UiUploadRegionBinding = Object.freeze({
    target: 'upload-region',
    get phase() {
      return phase()
    },
    role: field ? 'retained' : 'service',
    get revision() {
      return data().revision
    },
    get file() {
      return file()
    },
    get fileName() {
      return (
        file()?.name ??
        data().candidate?.name ??
        data().pendingResult?.name ??
        data().retryFile?.name ??
        null
      )
    },
    get canAcquire() {
      return canAcquire()
    },
    get busy() {
      return busy()
    },
    get occupied() {
      return !!file()
    },
    get issue() {
      return data().issue
    },
    progress: options.uploadController ? progress : null,
    actions: Object.freeze({
      ...(options.uploadController ? { cancel: cancelButton } : {}),
      ...(options.retry ? { retry: retryButton } : {}),
      retryDelivery: retryDeliveryButton,
      ...(field ? { remove: removeButton } : {}),
    }),
    acquire,
  })
  owners.set(region, field ?? null)
  const unregister: (() => void)[] = []
  if (field) {
    unregister.push(
      field.addCheck(() =>
        busy()
          ? message('uploadPending')
          : data().pendingResult
            ? message('uploadDeliveryFailed')
            : null,
      ),
    )
    unregister.push(field.trackDraft(() => busy() || !!data().pendingResult))
    // A value write can come from a retained editor, reset or canonical acceptance.
    // Only the matching region publication may preserve its own delivery.
    unregister.push(
      watch(
        () => fieldSession!.publication.read().valueWrite,
        (write) => {
          const previous = data()
          if (previous.phase !== 'disposed' && write !== previous.writeBatch)
            retire(previous, 'superseded', {}, undefined, false)
        },
        { flush: 'sync' },
      ),
    )
  }
  scope.run(() =>
    watch(
      [editable, () => fieldSession?.publication.lease],
      () => {
        const previous = data()
        if (previous.phase !== 'disposed')
          publish({ ...previous, revision: previous.revision + 1 })
      },
      { flush: 'sync' },
    ),
  )
  const state = Object.freeze({
    get phase() {
      return phase()
    },
    get file() {
      return file()
    },
    get candidate() {
      return data().candidate
    },
    get task() {
      const task = data().task
      return task
        ? Object.freeze({ state: task.state, result: task.result })
        : null
    },
    get pendingResult() {
      return data().pendingResult
    },
    get issue() {
      return data().issue
    },
    get failureStage() {
      return data().failureStage
    },
    get busy() {
      return busy()
    },
    get canAcquire() {
      return canAcquire()
    },
    get canCancel() {
      return canCancel()
    },
    get canRetry() {
      return canRetry()
    },
    get canRetryDelivery() {
      return canRetryDelivery()
    },
    get canRemove() {
      return canRemove()
    },
  })
  const control: UiUploadRegionControl<H, M> = Object.freeze({
    state,
    bindings: Object.freeze({
      region,
      progress,
      cancelButton,
      retryButton,
      retryDeliveryButton,
      removeButton,
    }),
    acquire,
    retry,
    retryDelivery,
    cancel,
    remove,
    releaseResult,
    dispose() {
      if (
        data().phase === 'disposed' ||
        participation?.beginDisposal() === false
      )
        return
      const previous = data()
      retire(
        previous,
        'cancelled',
        {
          phase: 'disposed',
        },
        () => {
          scope.stop()
          if (field && fieldOwners.get(toRaw(field)) === owner)
            fieldOwners.delete(toRaw(field))
          runEditingEffects([...unregister.reverse(), detach])
        },
      )
    },
  })
  participation?.connect(control)
  return control
}
