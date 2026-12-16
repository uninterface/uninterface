import {
  prepareLifetime,
  type UiLifetimeParticipation,
} from '../controls/participation'
import { requireUiText } from '../text/source'
import { computed } from 'vue'
import { createUiAtomicSnapshot } from '../state/atomic-snapshot'
import {
  createLoadErrorListeners,
  normalizeLoadError,
  type UiLoadErrorHandler,
  type UiSearchLoadErrorContext,
} from '../loading/load-error'

export interface UiSearchResult<T = unknown> {
  readonly key: string
  readonly label: string
  readonly disabled: boolean
  readonly item: T
  readonly matchRanges?: readonly (readonly [start: number, end: number])[]
}
export interface UiSearchBinding<T = unknown> {
  readonly query: string
  readonly results: readonly UiSearchResult<T>[]
  /** Whether the provider found matches before filtering candidates for the editor. */
  readonly hasMatches?: boolean
  readonly status:
    | 'idle'
    | 'waiting'
    | 'loading'
    | 'ready'
    | 'error'
    | 'disposed'
  readonly error: Error | null
  onLoadError(handler: UiLoadErrorHandler<UiSearchLoadErrorContext>): () => void
  setQuery(query: string): void
  /** Synchronize programmatic/accepted text without issuing a search. */
  syncQuery(query: string): void
  refresh(): Promise<void>
  isCurrent(result: UiSearchResult<T>): boolean
  describe(key: string): string | undefined
}
export interface UiTextSuggestionsBinding<T = unknown>
  extends UiSearchBinding<T> {
  text(item: T): string
}
export type UiSearchOptions<T> = UiLifetimeParticipation<
  UiSearchControl<NoInfer<T>>
> & {
  key(item: T): string
  label(item: T): string
  disabled?(item: T): boolean
  matchRanges?(item: T): UiSearchResult<T>['matchRanges']
  debounceMs?: number
  minLength?: number
}
export interface UiSearchControl<T> extends UiSearchBinding<T> {
  readonly bindings: {
    readonly select: UiSearchBinding<T>
    readonly suggestions: UiSearchBinding<T>
    textInput(options: { text(item: T): string }): UiTextSuggestionsBinding<T>
  }
  clear(): void
  dispose(): void
}
export function createUiSearchControl<T>(
  provider: (request: {
    query: string
    signal: AbortSignal
  }) => readonly T[] | Promise<readonly T[]>,
  options: UiSearchOptions<T>,
): UiSearchControl<T> {
  const participation = prepareLifetime<UiSearchControl<T>>(options)
  const delay = options.debounceMs ?? 150,
    minLength = options.minLength ?? 0
  if (
    !Number.isFinite(delay) ||
    delay < 0 ||
    !Number.isInteger(minLength) ||
    minLength < 0
  )
    throw new Error('Invalid search debounce/minimum length.')
  interface Request {
    abort: AbortController
    timer?: ReturnType<typeof setTimeout>
  }
  const empty: readonly UiSearchResult<T>[] = Object.freeze([])
  const state = createUiAtomicSnapshot<{
    query: string
    status: UiSearchBinding<T>['status']
    results: readonly UiSearchResult<T>[]
    error: Error | null
    descriptions: ReadonlyMap<string, string>
    request?: Request
  }>({
    query: '',
    status: 'idle',
    results: empty,
    error: null,
    descriptions: new Map(),
  })
  const errors = createLoadErrorListeners<UiSearchLoadErrorContext>()
  const onLoadError = errors.subscribe

  function cancel(request?: Request) {
    if (request?.timer !== undefined) clearTimeout(request.timer)
    request?.abort.abort()
  }
  function alive() {
    const current = state.read()
    if (current.status === 'disposed' || participation?.ending)
      throw new Error('Search control is disposed.')
    return current
  }
  async function read(query: string, request: Request) {
    if (state.read().request !== request) return
    const fail = (thrown: unknown) => {
      const error = normalizeLoadError(thrown, 'Search source failed to load.')
      state.commit(
        (current) =>
          current.request === request
            ? { ...current, request: undefined, status: 'error', error }
            : undefined,
        () => errors.publish(error, Object.freeze({ query })),
      )
    }
    let results: readonly UiSearchResult<T>[]
    try {
      const items = await provider({ query, signal: request.abort.signal })
      if (state.read().request !== request) return
      results = Object.freeze(
        items.map((item) => {
          const key = options.key(item)
          const label = options.label(item)
          const disabled = Boolean(options.disabled?.(item))
          const ranges = options.matchRanges?.(item)
          const matchRanges = ranges?.map(([start, end]) =>
            Object.freeze([start, end] as const),
          )
          return Object.freeze({
            key,
            label,
            disabled,
            item,
            ...(matchRanges && { matchRanges: Object.freeze(matchRanges) }),
          })
        }),
      )
    } catch (error) {
      fail(error)
      return
    }
    if (state.read().request !== request) return
    try {
      const keys = new Set<string>()
      for (const { key, label } of results) {
        if (typeof key !== 'string')
          throw new Error('Every entry requires a string key.')
        if (keys.has(key)) throw new Error(`Duplicate entry key: ${key}`)
        keys.add(key)
        requireUiText(label, `Entry ${key} requires a text label.`)
      }
    } catch (error) {
      if (state.read().request !== request) return
      fail(error)
      throw error
    }
    state.commit((current) => {
      if (current.request !== request) return
      const descriptions = new Map(current.descriptions)
      for (const result of results) descriptions.set(result.key, result.label)
      return {
        ...current,
        status: 'ready',
        request: undefined,
        results,
        descriptions,
      }
    })
  }
  function change(query: string, mode: 'idle' | 'search' | 'refresh') {
    alive()
    const request: Request | undefined =
      mode !== 'idle' && query.length >= minLength
        ? { abort: new AbortController() }
        : undefined
    const waiting = mode === 'search' && delay > 0
    let started: Promise<void> | undefined
    state.commit(
      (current) => ({
        ...current,
        query,
        status: request ? (waiting ? 'waiting' : 'loading') : 'idle',
        results: empty,
        error: null,
        request,
      }),
      (previous) => {
        cancel(previous.request)
        if (!request || state.read().request !== request) return
        if (!waiting) {
          started = read(query, request)
          // The request can fail even if the initiating watcher threw.
          void started.catch(() => {})
          return
        }
        request.timer = setTimeout(() => {
          request.timer = undefined
          state.commit(
            (current) =>
              current.request === request
                ? { ...current, status: 'loading' }
                : undefined,
            () => {
              void read(query, request).catch(() => {})
            },
          )
        }, delay)
      },
    )
    return started
  }
  async function refresh() {
    await change(alive().query, 'refresh')
  }
  const binding: UiSearchBinding<T> = {
    onLoadError,
    get query() {
      return state.read().query
    },
    get results() {
      return state.read().results
    },
    get status() {
      return state.read().status
    },
    get error() {
      return state.read().error
    },
    setQuery(value) {
      void change(value, 'search')?.catch(() => {})
    },
    syncQuery(value) {
      change(value, 'idle')
    },
    refresh,
    isCurrent(result) {
      const current = state.read()
      return (
        current.status === 'ready' &&
        current.results.includes(result) &&
        !result.disabled &&
        !options.disabled?.(result.item) &&
        state.read() === current
      )
    },
    describe(key) {
      return state.read().descriptions.get(key)
    },
  }
  const control: UiSearchControl<T> = {
    onLoadError,
    get query() {
      return binding.query
    },
    get results() {
      return binding.results
    },
    get status() {
      return binding.status
    },
    get error() {
      return binding.error
    },
    setQuery: binding.setQuery,
    syncQuery: binding.syncQuery,
    refresh,
    isCurrent: binding.isCurrent,
    describe: binding.describe,
    bindings: {
      select: binding,
      suggestions: binding,
      textInput({ text }) {
        const candidates = computed(() =>
          binding.results.filter(
            (result) => text(result.item) !== binding.query,
          ),
        )
        return {
          onLoadError,
          get query() {
            return binding.query
          },
          get results() {
            return candidates.value
          },
          get hasMatches() {
            return binding.results.length > 0
          },
          get status() {
            return binding.status
          },
          get error() {
            return binding.error
          },
          setQuery: binding.setQuery,
          syncQuery: binding.syncQuery,
          refresh,
          isCurrent: (result) =>
            candidates.value.includes(result) && binding.isCurrent(result),
          describe: binding.describe,
          text,
        }
      },
    },
    clear() {
      change('', 'idle')
    },
    dispose() {
      if (participation?.beginDisposal() === false) return
      state.commit(
        (current) =>
          current.status === 'disposed'
            ? undefined
            : {
                ...current,
                status: 'disposed',
                request: undefined,
                results: empty,
                error: null,
              },
        (previous) => {
          errors.clear()
          cancel(previous.request)
        },
      )
    },
  }
  participation?.connect(control)
  return control
}
