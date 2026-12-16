import { prepareLifetime, type UiLifetimeParticipation } from '../participation'
import {
  createUiAtomicSnapshot,
  reportObserverError,
} from '../../state/atomic-snapshot'

export type RunCloseTrigger = 'close-button' | 'escape' | 'backdrop'

export type RunCancelReason<R extends string = never> =
  | R
  | RunCloseTrigger
  | 'cancel'
  | 'owner-disposed'
  | 'view-removed'
export type RunResult<T, R extends string = never> =
  | { status: 'completed'; value: T }
  | { status: 'cancelled'; reason: RunCancelReason<R> }
  | { status: 'error'; error: unknown }
export type RunCloseRequest<T, R extends string = never> = Exclude<
  RunResult<T, R>,
  { status: 'error' }
>

export interface RunSession<T, R extends string = never> {
  readonly id: number
  /** Aborted when this run begins terminal cleanup. Business work must cooperate. */
  readonly signal: AbortSignal
  complete(value: T): Promise<boolean>
  cancel(reason?: RunCancelReason<R>): Promise<boolean>
  fail(error: unknown): boolean
}
export interface RunOptions<T, R extends string = never> {
  setup?(session: RunSession<T, R>): void | Promise<void>
  /** Runs after presentation is established. Async work must cooperate with signal; terminal cleanup does not await this hook. */
  opened?(session: RunSession<T, R>): void | Promise<void>
  beforeClose?(
    request: RunCloseRequest<T, R>,
    session: RunSession<T, R>,
  ): boolean | Promise<boolean>
  teardown?(
    session: RunSession<T, R>,
    result: RunResult<T, R>,
  ): void | Promise<void>
}
export interface RunControl<T, R extends string = never> {
  readonly state: Readonly<{
    phase: 'idle' | 'setup' | 'opening' | 'open' | 'closing'
    pendingClose: boolean
    session: RunSession<T, R> | undefined
  }>
  run(options?: RunOptions<T, R>): Promise<RunResult<T, R>>
  dispose(): Promise<void>
}

interface RunPresentation {
  open(session: RunSession<any, any>): Promise<void>
  close(): Promise<void>
}
interface RunAttachment {
  attach(presentation: RunPresentation): () => Promise<void>
}
const attachments = new WeakMap<object, RunAttachment>()

/** Internal core/view coordination; not a business lifecycle operation. */
export function attachRunPresentation(
  control: RunControl<any, any>,
  presentation: RunPresentation,
) {
  const attachment = attachments.get(control)
  if (!attachment)
    throw new Error('An interaction requires a factory-created run control.')
  return attachment.attach(presentation)
}

export function createRunControl<T, R extends string = never>(
  options: UiLifetimeParticipation<RunControl<T, R>> = {},
): RunControl<T, R> {
  const participation = prepareLifetime<RunControl<T, R>>(options)
  let presentation: RunPresentation | undefined
  let disposed = false
  let sequence = 0
  type Run = {
    session: RunSession<T, R>
    abort: AbortController
    options: RunOptions<T, R>
    view: RunPresentation
    resolve(result: RunResult<T, R>): void
    result: Promise<RunResult<T, R>>
    startup: Promise<void>
    startupFailed?: { error: unknown }
  }
  const snapshot = createUiAtomicSnapshot<{
    run?: Run
    phase: RunControl<T, R>['state']['phase']
    guard?: object
  }>({ phase: 'idle' })
  const state = Object.freeze({
    get phase() {
      return snapshot.read().phase
    },
    get pendingClose() {
      return !!snapshot.read().guard
    },
    get session() {
      return snapshot.read().run?.session
    },
  })
  const live = (run: Run) => {
    const current = snapshot.read()
    return (
      current.run === run &&
      current.phase !== 'closing' &&
      presentation === run.view &&
      !disposed
    )
  }
  const errorResult = (error: unknown): RunResult<T, R> => ({
    status: 'error',
    error,
  })
  function combined(result: RunResult<T, R>, error: unknown): RunResult<T, R> {
    return errorResult(
      result.status === 'error'
        ? new AggregateError(
            [result.error, error],
            'Interaction operation and cleanup failed.',
            { cause: result.error },
          )
        : error,
    )
  }
  function finish(
    run: Run,
    outcome: RunResult<T, R>,
    waitStartup = true,
  ): Promise<boolean> {
    if (snapshot.read().run !== run || state.phase === 'closing')
      return Promise.resolve(false)
    try {
      snapshot.commit(() => ({ run, phase: 'closing' }))
    } catch (error) {
      reportObserverError(error)
    } finally {
      run.abort.abort()
    }
    return (async () => {
      let result = outcome
      if (waitStartup) {
        await run.startup
        if (run.startupFailed)
          result = combined(result, run.startupFailed.error)
      }
      try {
        await run.view.close()
      } catch (error) {
        result = combined(result, error)
      }
      try {
        await run.options.teardown?.(run.session, result)
      } catch (error) {
        result = combined(result, error)
      }
      try {
        snapshot.commit((current) =>
          current.run === run ? { phase: 'idle' } : undefined,
        )
      } catch (error) {
        reportObserverError(error)
      } finally {
        run.resolve(result)
      }
      return true
    })()
  }
  async function request(run: Run, request: RunCloseRequest<T, R>) {
    if (
      !live(run) ||
      (state.phase !== 'open' && state.phase !== 'opening') ||
      state.pendingClose
    )
      return false
    const guard = {}
    const ownsGuard = () => live(run) && snapshot.read().guard === guard
    try {
      snapshot.commit((current) => ({ ...current, guard }))
      if (!ownsGuard()) return false
      const allowed = await (run.options.beforeClose?.(request, run.session) ??
        true)
      if (!ownsGuard()) return false
      if (typeof allowed !== 'boolean')
        throw new Error('Interaction beforeClose must return a boolean.')
      if (allowed) return finish(run, request)
      snapshot.commit((current) => ({ ...current, guard: undefined }))
      return false
    } catch (error) {
      if (ownsGuard()) return finish(run, errorResult(error))
      reportObserverError(error)
      return false
    }
  }
  const control: RunControl<T, R> = {
    state,
    run(options = {}) {
      if (disposed)
        return Promise.resolve(
          errorResult(new Error('Interaction control is disposed.')),
        )
      if (snapshot.read().run)
        return Promise.resolve(
          errorResult(new Error('Interaction already has an active run.')),
        )
      if (!presentation)
        return Promise.resolve(
          errorResult(new Error('Interaction requires a mounted view.')),
        )
      const view = presentation
      const settings = { ...options }
      // Option accessors may synchronously change the view or claim a run.
      if (disposed || presentation !== view)
        return Promise.resolve(
          errorResult(new Error('Interaction view is unavailable.')),
        )
      if (snapshot.read().run)
        return Promise.resolve(
          errorResult(new Error('Interaction already has an active run.')),
        )
      let resolve!: (result: RunResult<T, R>) => void
      const result = new Promise<RunResult<T, R>>((done) => {
        resolve = done
      })
      const abort = new AbortController()
      const session: RunSession<T, R> = Object.freeze({
        id: ++sequence,
        signal: abort.signal,
        complete: (value: T) => request(run, { status: 'completed', value }),
        cancel: (reason: RunCancelReason<R> = 'cancel') =>
          request(run, { status: 'cancelled', reason }),
        fail: (error: unknown) => {
          if (!live(run)) return false
          void finish(run, errorResult(error))
          return true
        },
      })
      const run: Run = {
        session,
        abort,
        options: settings,
        view,
        resolve,
        result,
        startup: Promise.resolve(),
      }
      run.startup = Promise.resolve().then(async () => {
        try {
          if (!live(run)) return
          await run.options.setup?.(session)
          if (!live(run)) return
          snapshot.commit((current) => ({ ...current, phase: 'opening' }))
          if (!live(run)) return
          await run.view.open(session)
          if (!live(run)) return
          snapshot.commit((current) => ({ ...current, phase: 'open' }))
        } catch (error) {
          if (live(run)) void finish(run, errorResult(error), false)
          else run.startupFailed = { error }
        }
      })
      try {
        snapshot.commit(() => ({ run, phase: 'setup' }))
      } catch (error) {
        reportObserverError(error)
        void finish(run, errorResult(error))
      }
      void run.startup.then(async () => {
        if (!live(run)) return
        try {
          await run.options.opened?.(session)
        } catch (error) {
          await finish(run, errorResult(error))
        }
      })
      return result
    },
    async dispose() {
      // Owner disposal starts synchronously. An early caller joins the same
      // run after the owner has invoked its scheduled cleanup.
      if (participation?.awaitingDisposal) await Promise.resolve()
      if (!disposed) {
        disposed = true
        participation?.beginDisposal()
      }
      const run = snapshot.read().run
      if (run) {
        void finish(run, { status: 'cancelled', reason: 'owner-disposed' })
        await run.result
      }
    },
  }
  attachments.set(control, {
    attach(view) {
      if (disposed)
        throw new Error('Cannot attach a disposed interaction control.')
      if (presentation)
        throw new Error(
          'An interaction control can only have one attached view.',
        )
      presentation = view
      return async () => {
        if (presentation !== view) return
        const run = snapshot.read().run
        presentation = undefined
        if (run) {
          void finish(run, { status: 'cancelled', reason: 'view-removed' })
          await run.result
        }
      }
    },
  })
  participation?.connect(control)
  return control
}
