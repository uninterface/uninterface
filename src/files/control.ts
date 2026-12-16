import {
  prepareLifetime,
  type UiLifetimeParticipation,
} from '../controls/participation'
import { shallowReactive, shallowReadonly } from 'vue'
import {
  createUiAtomicSnapshot,
  reportObserverError,
} from '../state/atomic-snapshot'
export interface UiFileDescriptor<TValue = unknown, TMetadata = unknown> {
  key: string
  value: TValue
  name: string
  size?: number
  mediaType?: string
  lastModified?: number
  contentUrl?: string
  previewUrl?: string
  metadata?: TMetadata
}
let sequence = 0
export function createUiFileDescriptorFromFile(
  file: File,
  options: { key?: string } = {},
): UiFileDescriptor<File> {
  return {
    key: options.key ?? `file-${++sequence}`,
    value: file,
    name: file.name,
    size: file.size,
    mediaType: file.type,
    lastModified: file.lastModified,
  }
}
export type UiUploadStatus =
  | 'queued'
  | 'uploading'
  | 'complete'
  | 'failed'
  | 'cancelled'
export interface UiUploadProgressValue {
  loaded: number
  total: number | null
}
export interface UiUploadContext {
  signal: AbortSignal
  reportProgress(progress: UiUploadProgressValue): void
}
export type UiUploadTransport<H, M = unknown> = (
  file: UiFileDescriptor<File>,
  context: UiUploadContext,
) => Promise<UiFileDescriptor<H, M>>
export interface UiUploadTaskState<H, M = unknown> {
  id: string
  file: UiFileDescriptor<File>
  status: UiUploadStatus
  progress: UiUploadProgressValue
  error: unknown
  value: UiFileDescriptor<H, M> | null
}
export interface UiUploadTask<H, M = unknown> {
  readonly state: Readonly<UiUploadTaskState<H, M>>
  readonly result: Promise<UiFileDescriptor<H, M>>
  cancel(): void
  retry(): UiUploadTask<H, M>
}
export interface UiUploadController<H, M = unknown> {
  readonly tasks: ReadonlyMap<string, UiUploadTask<H, M>>
  upload(file: UiFileDescriptor<File>): UiUploadTask<H, M>
  dispose(): void
}
export function createUiUploadController<H, M = unknown>(
  options: {
    transport: UiUploadTransport<H, M>
  } & UiLifetimeParticipation<UiUploadController<NoInfer<H>, NoInfer<M>>>,
): UiUploadController<H, M> {
  const participation = prepareLifetime<UiUploadController<H, M>>(options)
  const tasks = shallowReactive(new Map<string, UiUploadTask<H, M>>())
  let disposed = false,
    next = 0
  function upload(file: UiFileDescriptor<File>): UiUploadTask<H, M> {
    if (disposed || participation?.ending)
      throw new Error('Upload controller is disposed.')
    if (!file.key || !file.value)
      throw new Error('Upload requires a local file descriptor.')
    const id = `upload-${++next}`
    const snapshot = createUiAtomicSnapshot<UiUploadTaskState<H, M>>({
      id,
      file,
      status: 'queued',
      progress: Object.freeze({ loaded: 0, total: null }),
      error: null,
      value: null,
    })
    const state = Object.freeze({
      id,
      file,
      get status() {
        return snapshot.read().status
      },
      get progress() {
        return snapshot.read().progress
      },
      get error() {
        return snapshot.read().error
      },
      get value() {
        return snapshot.read().value
      },
    })
    const abort = new AbortController()
    let resolve!: (value: UiFileDescriptor<H, M>) => void,
      reject!: (error: unknown) => void
    const result = new Promise<UiFileDescriptor<H, M>>((yes, no) => {
      resolve = yes
      reject = no
    })
    // Observing state without awaiting result must not produce an unhandled rejection.
    void result.catch(() => {})
    const active = () =>
      state.status === 'queued' || state.status === 'uploading'
    function settle(
      terminal: Pick<UiUploadTaskState<H, M>, 'status' | 'error' | 'value'>,
    ) {
      if (!active()) return
      try {
        snapshot.commit(
          (current) => ({ ...current, ...terminal }),
          () => {
            if (terminal.status === 'cancelled') abort.abort()
            if (terminal.value) resolve(terminal.value)
            else reject(terminal.error)
          },
        )
      } catch (error) {
        reportObserverError(error)
      }
    }
    const task: UiUploadTask<H, M> = {
      state,
      result,
      cancel() {
        settle({
          status: 'cancelled',
          error: new DOMException('Upload cancelled', 'AbortError'),
          value: null,
        })
      },
      retry() {
        if (active()) return task
        return upload(file)
      },
    }
    try {
      tasks.set(id, task)
    } catch (error) {
      reportObserverError(error)
    }
    void Promise.resolve().then(async () => {
      if (!active() || disposed) return
      try {
        snapshot.commit((current) => ({ ...current, status: 'uploading' }))
        if (!active() || disposed) return
        const value = await options.transport(file, {
          signal: abort.signal,
          reportProgress(progress) {
            if (!active() || abort.signal.aborted) return
            if (
              !Number.isFinite(progress.loaded) ||
              progress.loaded < 0 ||
              (progress.total !== null &&
                (!Number.isFinite(progress.total) ||
                  progress.total < progress.loaded))
            )
              throw new Error('Invalid upload progress.')
            const report = Object.freeze({ ...progress })
            snapshot.commit((current) =>
              active() ? { ...current, progress: report } : undefined,
            )
          },
        })
        if (!active()) return
        if (
          !value ||
          typeof value.key !== 'string' ||
          !value.key ||
          typeof value.name !== 'string'
        )
          throw new Error('Upload transport must return a file descriptor.')
        settle({ status: 'complete', error: null, value })
      } catch (error) {
        settle({ status: 'failed', error, value: null })
      }
    })
    return task
  }
  const control: UiUploadController<H, M> = {
    tasks: shallowReadonly(tasks),
    upload,
    dispose() {
      if (disposed || participation?.beginDisposal() === false) return
      disposed = true
      for (const task of tasks.values()) task.cancel()
    },
  }
  participation?.connect(control)
  return control
}
