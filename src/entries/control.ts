import {
  prepareLifetime,
  type UiLifetimeParticipation,
} from '../controls/participation'
import { requireUiText } from '../text/source'
import { shallowReactive, shallowReadonly } from 'vue'
import { createUiAtomicSnapshot } from '../state/atomic-snapshot'
import {
  createLoadErrorListeners,
  normalizeLoadError,
  type UiBranchLoadErrorContext,
  type UiLoadErrorHandler,
} from '../loading/load-error'
import type {
  UiEntry,
  UiEntryCollection,
  UiEntrySelection,
  UiEntrySource,
} from './types'

type Item<P> = Exclude<UiEntry<P>, { kind: 'separator' }>
interface EntryRequest {
  abort: AbortController
  promise: Promise<void>
}

interface Branch<P> {
  identity: object
  source: UiEntrySource<P>
  state: UiEntryCollection<P>
  loaded: boolean
  request?: EntryRequest
}

interface EntryState<P> {
  disposed: boolean
  branches: ReadonlyMap<string | undefined, Branch<P>>
  entries: ReadonlyMap<string, UiEntry<P>>
  descriptions: ReadonlyMap<string, Item<P>>
  selections: ReadonlyMap<string, readonly string[]>
}

export interface UiEntryControl<P = unknown> {
  readonly disposed: boolean
  collection(parentKey?: string): UiEntryCollection<P>
  load(parentKey?: string): Promise<void>
  clear(parentKey?: string): void
  refresh(parentKey?: string): Promise<void>
  onLoadError(handler: UiLoadErrorHandler<UiBranchLoadErrorContext>): () => void
  search(query: string): Promise<void>
  find(key: string): UiEntry<P> | undefined
  describe(key: string): Item<P> | undefined
  selectionFor(key: string): UiEntrySelection | undefined
  selectedKeys(scope: string): readonly string[]
  setSelectedKeys(scope: string, keys: readonly string[]): void
  choose(key: string): boolean
  dispose(): void
}

export function createUiEntryControl<P = unknown>(
  source: UiEntrySource<P>,
  options: {
    selection?: readonly UiEntrySelection[]
  } & UiLifetimeParticipation<UiEntryControl<NoInfer<P>>> = {},
): UiEntryControl<P> {
  const participation = prepareLifetime<UiEntryControl<P>>(options)
  const errors = createLoadErrorListeners<UiBranchLoadErrorContext>()
  const handles = new WeakMap<object, UiEntryCollection<P>>()
  const detached = new WeakMap<object, UiEntryCollection<P>>()
  const scopes = (options.selection ?? []).map((scope) =>
    Object.freeze({
      ...scope,
      keys: scope.keys && Object.freeze([...scope.keys]),
      selectedKeys:
        scope.selectedKeys && Object.freeze([...scope.selectedKeys]),
    }),
  )
  const selections = new Map<string, readonly string[]>()
  const occupied = new Set<string>()
  for (const scope of scopes) {
    if (
      !scope.key ||
      selections.has(scope.key) ||
      !['single', 'multiple'].includes(scope.mode)
    )
      throw new Error('Invalid entry selection scope.')
    if (!scope.keys && scopes.length > 1)
      throw new Error(
        'An all-items selection scope cannot overlap another scope.',
      )
    for (const key of scope.keys ?? []) {
      if (occupied.has(key))
        throw new Error(`Overlapping selection key: ${key}`)
      occupied.add(key)
    }
    selections.set(scope.key, [])
  }
  function alive() {
    const current = state.read()
    if (current.disposed || participation?.ending)
      throw new Error('Entry control is disposed.')
    return current
  }
  function makeBranch(source: UiEntrySource<P>): Branch<P> {
    const loaded = typeof source !== 'function'
    return {
      identity: {},
      source,
      loaded,
      state: {
        entries: loaded ? source : [],
        status: loaded ? 'ready' : 'idle',
        error: null,
        query: '',
      },
    }
  }
  function validate(
    entries: readonly UiEntry<P>[],
    ancestors = new Set<object>(),
  ) {
    if (!Array.isArray(entries))
      throw new Error('Entry source must return an array.')
    if (ancestors.has(entries)) throw new Error('Cyclic entry structure.')
    ancestors.add(entries)
    for (const entry of entries) {
      if (!entry || typeof entry.key !== 'string')
        throw new Error('Every entry requires a string key.')
      if (
        'href' in entry &&
        entry.href &&
        /^(?:javascript|data|vbscript):/i.test(
          entry.href.replace(/[\s\u0000-\u001f]/g, ''),
        )
      )
        throw new Error('Unsafe navigation URL.')
      if (
        ![undefined, 'item', 'submenu', 'group', 'separator'].includes(
          entry.kind,
        )
      )
        throw new Error('Unknown entry kind.')
      if (entry.kind !== 'separator')
        requireUiText(entry.label, `Entry ${entry.key} requires a text label.`)
      if (entry.kind === 'group') validate(entry.entries, ancestors)
      if (entry.kind === 'submenu' && typeof entry.children !== 'function')
        validate(entry.children, ancestors)
    }
    ancestors.delete(entries)
  }
  function settled(branch: Branch<P>): UiEntryCollection<P> {
    return branch.request
      ? { ...branch.state, status: branch.loaded ? 'ready' : 'idle' }
      : branch.state
  }

  function reconcile(
    current: Readonly<EntryState<P>>,
    key: string | undefined,
    replacement: Branch<P>,
    retiring: EntryRequest[],
  ): EntryState<P> {
    const root =
      key === undefined ? replacement : current.branches.get(undefined)!
    const branches = new Map<string | undefined, Branch<P>>([[undefined, root]])
    const entries = new Map<string, UiEntry<P>>()
    const descriptions = new Map(current.descriptions)
    function walk(definitions: readonly UiEntry<P>[]) {
      for (const entry of definitions) {
        if (entries.has(entry.key))
          throw new Error(`Duplicate entry key: ${entry.key}`)
        entries.set(entry.key, entry)
        if (entry.kind !== 'separator') descriptions.set(entry.key, entry)
        if (entry.kind === 'group') walk(entry.entries)
        if (entry.kind === 'submenu') {
          const existing =
            entry.key === key ? replacement : current.branches.get(entry.key)
          const child =
            existing?.source === entry.children
              ? existing
              : makeBranch(entry.children)
          branches.set(entry.key, child)
          walk(child.state.entries)
        }
      }
    }
    walk(root.state.entries)
    for (const [branchKey, branch] of current.branches) {
      if (branches.get(branchKey)?.identity === branch.identity) continue
      if (branch.request) retiring.push(branch.request)
      detached.set(branch.identity, settled(branch))
    }
    return { ...current, branches, entries, descriptions }
  }

  const root = makeBranch(source)
  validate(root.state.entries)
  const state = createUiAtomicSnapshot(
    reconcile(
      {
        disposed: false,
        branches: new Map(),
        entries: new Map(),
        descriptions: new Map(),
        selections,
      },
      undefined,
      root,
      [],
    ),
  )

  function branchFor(current: Readonly<EntryState<P>>, key?: string) {
    const branch = current.branches.get(key)
    if (!branch) throw new Error(`Unknown submenu: ${key}`)
    return branch
  }
  function collection(key?: string) {
    const { identity } = branchFor(state.read(), key)
    const existing = handles.get(identity)
    if (existing) return existing
    function read() {
      const branch = state.read().branches.get(key)
      return branch?.identity === identity
        ? branch.state
        : detached.get(identity)!
    }
    const handle = shallowReadonly(
      shallowReactive({
        get entries() {
          return read().entries
        },
        get status() {
          return read().status
        },
        get error() {
          return read().error
        },
        get query() {
          return read().query
        },
      }),
    )
    handles.set(identity, handle)
    return handle
  }

  function run(
    key: string | undefined,
    force: boolean,
    query?: string,
  ): Promise<void> {
    const snapshot = alive()
    const branch = branchFor(snapshot, key)
    if (!force && branch.request) return branch.request.promise
    if (!force && branch.state.status === 'ready') return Promise.resolve()
    const abort = new AbortController()
    let resolve!: () => void
    let reject!: (error: unknown) => void
    const promise = new Promise<void>((done, failed) => {
      resolve = done
      reject = failed
    })
    void promise.catch(() => {})
    const request = { abort, promise }
    const owns = (current: Readonly<EntryState<P>>) =>
      !current.disposed && current.branches.get(key)?.request === request
    const requestedQuery = query ?? branch.state.query
    const changed = requestedQuery !== branch.state.query
    const loaded = !changed && branch.loaded
    const pending: Branch<P> = {
      ...branch,
      loaded,
      request,
      state: {
        entries: changed ? [] : branch.state.entries,
        status: loaded ? 'refreshing' : 'loading',
        error: null,
        query: requestedQuery,
      },
    }
    function fail(thrown: unknown) {
      const error = normalizeLoadError(thrown, 'Entry source failed to load.')
      return state.commit(
        (current) => {
          if (!owns(current)) return
          const active = branchFor(current, key)
          const failure: Branch<P> = {
            ...active,
            request: undefined,
            state: { ...active.state, status: 'error', error },
          }
          return {
            ...current,
            branches: new Map(current.branches).set(key, failure),
          }
        },
        () =>
          errors.publish(
            error,
            Object.freeze(key === undefined ? {} : { parentKey: key }),
          ),
      )
    }
    async function execute() {
      if (!owns(state.read())) return
      let entries: readonly UiEntry<P>[]
      try {
        entries =
          typeof branch.source === 'function'
            ? await branch.source({
                signal: abort.signal,
                query: requestedQuery,
              })
            : branch.source
      } catch (error) {
        fail(error)
        return
      }
      if (!owns(state.read())) return
      try {
        validate(entries)
      } catch (error) {
        if (fail(error)) throw error
        return
      }
      const retiring: EntryRequest[] = []
      let invalid: { error: unknown } | undefined
      state.commit(
        (current) => {
          if (!owns(current)) return
          const active = branchFor(current, key)
          try {
            return reconcile(
              current,
              key,
              {
                ...active,
                loaded: true,
                request: undefined,
                state: {
                  entries,
                  status: 'ready',
                  error: null,
                  query: requestedQuery,
                },
              },
              retiring,
            )
          } catch (error) {
            invalid = { error }
          }
        },
        () => {
          for (const old of retiring) old.abort.abort()
        },
      )
      if (invalid && fail(invalid.error)) throw invalid.error
    }
    const retiring = branch.request ? [branch.request] : []
    state.commit(
      (current) =>
        changed
          ? reconcile(current, key, pending, retiring)
          : {
              ...current,
              branches: new Map(current.branches).set(key, pending),
            },
      () => {
        for (const old of retiring) old.abort.abort()
        void execute().then(resolve, reject)
      },
    )
    return promise
  }
  function selectionFor(key: string) {
    return scopes.find((scope) => !scope.keys || scope.keys.includes(key))
  }
  function setSelectedKeys(scopeKey: string, keys: readonly string[]) {
    alive()
    const scope = scopes.find((scope) => scope.key === scopeKey)
    if (!scope) throw new Error(`Unknown selection scope: ${scopeKey}`)
    const unique = [...new Set(keys)]
    if (
      unique.some(
        (key) =>
          typeof key !== 'string' || (scope.keys && !scope.keys.includes(key)),
      )
    )
      throw new Error('Selected keys must belong to their scope.')
    if (scope.mode === 'single' && unique.length > 1)
      throw new Error('Single selection accepts at most one key.')
    state.commit((current) => ({
      ...current,
      selections: new Map(current.selections).set(
        scopeKey,
        Object.freeze(unique),
      ),
    }))
  }
  for (const scope of scopes)
    setSelectedKeys(scope.key, scope.selectedKeys ?? [])
  const control: UiEntryControl<P> = {
    get disposed() {
      return state.read().disposed
    },
    collection,
    load: (key) => run(key, false),
    clear(key) {
      const branch = branchFor(alive(), key)
      const retiring = branch.request ? [branch.request] : []
      const cleared: Branch<P> = {
        ...branch,
        loaded: false,
        request: undefined,
        state: { ...branch.state, entries: [], status: 'idle', error: null },
      }
      state.commit(
        (current) => reconcile(current, key, cleared, retiring),
        () => {
          for (const old of retiring) old.abort.abort()
        },
      )
    },
    refresh: (key) => run(key, true),
    onLoadError: errors.subscribe,
    search: (query) => {
      if (typeof source !== 'function')
        throw new Error(
          'Entry search requires a provider that interprets query.',
        )
      return run(undefined, true, query)
    },
    find: (key) => state.read().entries.get(key),
    describe: (key) => state.read().descriptions.get(key),
    selectionFor,
    selectedKeys: (key) => {
      const value = state.read().selections.get(key)
      if (!value) throw new Error(`Unknown selection scope: ${key}`)
      return value
    },
    setSelectedKeys,
    choose(key) {
      const current = alive()
      const entry = current.entries.get(key)
      if (!entry || (entry.kind && entry.kind !== 'item') || entry.disabled)
        return false
      const scope = selectionFor(key)
      if (scope) {
        const selected = current.selections.get(scope.key)!
        setSelectedKeys(
          scope.key,
          scope.mode === 'single'
            ? [key]
            : selected.includes(key)
              ? selected.filter((value) => value !== key)
              : [...selected, key],
        )
      }
      return true
    },
    dispose() {
      if (participation?.beginDisposal() === false) return
      state.commit(
        (current) => {
          if (current.disposed) return
          const branches = new Map(current.branches)
          for (const [key, branch] of branches) {
            branches.set(key, {
              ...branch,
              request: undefined,
              state: {
                ...settled(branch),
                status: branch.loaded ? 'ready' : 'idle',
              },
            })
          }
          return { ...current, disposed: true, branches }
        },
        (previous) => {
          errors.clear()
          for (const branch of previous.branches.values())
            branch.request?.abort.abort()
        },
      )
    },
  }
  participation?.connect(control)
  return control
}
