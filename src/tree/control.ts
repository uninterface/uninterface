import {
  prepareLifetime,
  type UiLifetimeParticipation,
} from '../controls/participation'
import { shallowReactive, shallowReadonly } from 'vue'
import { createUiAtomicSnapshot } from '../state/atomic-snapshot'
import { requireUiText, type UiTextSource } from '../text/source'
import {
  createLoadErrorListeners,
  normalizeLoadError,
  type UiBranchLoadErrorContext,
  type UiLoadErrorHandler,
} from '../loading/load-error'

export interface UiTreeNode<T> {
  readonly key: string
  readonly label: UiTextSource
  readonly item: T
  readonly children?: UiTreeSource<T>
  readonly selectable?: boolean
  readonly disabled?: boolean
}

export type UiTreeSource<T> =
  | readonly UiTreeNode<T>[]
  | ((request: {
      signal: AbortSignal
    }) => readonly UiTreeNode<T>[] | Promise<readonly UiTreeNode<T>[]>)

export interface UiTreeCollection<T> {
  readonly nodes: readonly UiTreeNode<T>[]
  readonly loaded: boolean
  readonly status: 'idle' | 'loading' | 'ready' | 'refreshing' | 'error'
  readonly error: Error | null
}

export interface UiTreeControl<T> {
  readonly disposed: boolean
  collection(parentKey?: string): UiTreeCollection<T>
  find(key: string): UiTreeNode<T> | undefined
  describe(key: string): UiTreeNode<T> | undefined
  load(parentKey?: string): Promise<void>
  refresh(parentKey?: string): Promise<void>
  onLoadError(handler: UiLoadErrorHandler<UiBranchLoadErrorContext>): () => void
  dispose(): void
}

interface TreeRequest {
  abort: AbortController
  promise: Promise<void>
}

interface Branch<T> {
  identity: object
  source: UiTreeSource<T>
  collection: UiTreeCollection<T>
  request?: TreeRequest
}

interface TreeState<T> {
  disposed: boolean
  branches: ReadonlyMap<string | undefined, Branch<T>>
  nodes: ReadonlyMap<string, UiTreeNode<T>>
  descriptions: ReadonlyMap<string, UiTreeNode<T>>
}

export function createUiTreeControl<T>(
  source: UiTreeSource<T>,
  options: UiLifetimeParticipation<UiTreeControl<NoInfer<T>>> = {},
): UiTreeControl<T> {
  const participation = prepareLifetime<UiTreeControl<T>>(options)
  const errors = createLoadErrorListeners<UiBranchLoadErrorContext>()
  const handles = new WeakMap<object, UiTreeCollection<T>>()
  const retired = new WeakMap<object, UiTreeCollection<T>>()

  function makeBranch(source: UiTreeSource<T>): Branch<T> {
    const loaded = typeof source !== 'function'
    return {
      identity: {},
      source,
      collection: {
        nodes: loaded ? source : [],
        loaded,
        status: loaded ? 'ready' : 'idle',
        error: null,
      },
    }
  }

  // Labels can execute application code. Validate newly supplied definitions
  // before reading the current hierarchy for the structural commit.
  function validateLabels(
    nodes: readonly UiTreeNode<T>[],
    ancestors = new Set<object>(),
  ) {
    if (!Array.isArray(nodes))
      throw new Error('Tree source must return an array.')
    if (ancestors.has(nodes)) throw new Error('Cyclic tree source.')
    ancestors.add(nodes)
    for (const node of nodes) {
      if (!node || typeof node.key !== 'string' || !node.key)
        throw new Error('Tree nodes require a nonempty string key.')
      requireUiText(node.label, `Tree node ${node.key} requires a label.`)
      if (node.children !== undefined && typeof node.children !== 'function')
        validateLabels(node.children, ancestors)
    }
    ancestors.delete(nodes)
  }

  function reconcile(
    state: Readonly<TreeState<T>>,
    key: string | undefined,
    replacement: Branch<T>,
    retiring: TreeRequest[],
  ): TreeState<T> {
    const root =
      key === undefined ? replacement : state.branches.get(undefined)!
    const branches = new Map<string | undefined, Branch<T>>([[undefined, root]])
    const nodes = new Map<string, UiTreeNode<T>>()
    const descriptions = new Map(state.descriptions)
    function walk(branch: Branch<T>) {
      for (const node of branch.collection.nodes) {
        if (nodes.has(node.key))
          throw new Error(`Duplicate or cyclic tree node: ${node.key}`)
        nodes.set(node.key, node)
        descriptions.set(node.key, node)
        if (node.children === undefined) continue
        const existing =
          node.key === key ? replacement : state.branches.get(node.key)
        const child =
          existing?.source === node.children
            ? existing
            : makeBranch(node.children)
        branches.set(node.key, child)
        walk(child)
      }
    }
    walk(root)
    // Save the last accepted contents for handles borrowed before retirement.
    // These private writes follow all fallible structural validation.
    for (const [branchKey, branch] of state.branches) {
      if (branches.get(branchKey)?.identity === branch.identity) continue
      if (branch.request) retiring.push(branch.request)
      retired.set(branch.identity, settled(branch))
    }
    return { ...state, branches, nodes, descriptions }
  }

  function settled(branch: Branch<T>): UiTreeCollection<T> {
    const { collection } = branch
    return branch.request
      ? { ...collection, status: collection.loaded ? 'ready' : 'idle' }
      : collection
  }

  const root = makeBranch(source)
  validateLabels(root.collection.nodes)
  const state = createUiAtomicSnapshot(
    reconcile(
      {
        disposed: false,
        branches: new Map(),
        nodes: new Map(),
        descriptions: new Map(),
      },
      undefined,
      root,
      [],
    ),
  )

  function branchFor(snapshot: Readonly<TreeState<T>>, key?: string) {
    const branch = snapshot.branches.get(key)
    if (!branch) throw new Error(`Unknown tree branch: ${key}`)
    return branch
  }

  function collection(key?: string): UiTreeCollection<T> {
    const branch = branchFor(state.read(), key)
    const identity = branch.identity
    const existing = handles.get(identity)
    if (existing) return existing
    function read() {
      const current = state.read().branches.get(key)
      return current?.identity === identity
        ? current.collection
        : retired.get(identity)!
    }
    const handle = shallowReadonly(
      shallowReactive({
        get nodes() {
          return read().nodes
        },
        get loaded() {
          return read().loaded
        },
        get status() {
          return read().status
        },
        get error() {
          return read().error
        },
      }),
    )
    handles.set(identity, handle)
    return handle
  }

  function run(key: string | undefined, refresh: boolean): Promise<void> {
    const snapshot = state.read()
    if (snapshot.disposed || participation?.ending) return Promise.resolve()
    const branch = branchFor(snapshot, key)
    if (!refresh) {
      if (branch.request) return branch.request.promise
      if (branch.collection.status !== 'idle') return Promise.resolve()
    }
    const source = branch.source
    if (typeof source !== 'function') return Promise.resolve()
    const abort = new AbortController()
    const owns = (current: Readonly<TreeState<T>>) =>
      !current.disposed && current.branches.get(key)?.request === request
    function fail(thrown: unknown) {
      const error = normalizeLoadError(thrown, 'Tree source failed to load.')
      state.commit(
        (current) => {
          if (!owns(current)) return
          const active = branchFor(current, key)
          const failed: Branch<T> = {
            ...active,
            request: undefined,
            collection: { ...active.collection, status: 'error', error },
          }
          return {
            ...current,
            branches: new Map(current.branches).set(key, failed),
          }
        },
        () =>
          errors.publish(
            error,
            Object.freeze(key === undefined ? {} : { parentKey: key }),
          ),
      )
    }
    const promise = Promise.resolve().then(async () => {
      if (!owns(state.read())) return
      let nodes: readonly UiTreeNode<T>[]
      try {
        nodes = await source({ signal: abort.signal })
        if (!owns(state.read())) return
        validateLabels(nodes)
      } catch (error) {
        fail(error)
        return
      }

      const retiring: TreeRequest[] = []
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
                request: undefined,
                collection: {
                  nodes,
                  loaded: true,
                  status: 'ready',
                  error: null,
                },
              },
              retiring,
            )
          } catch (error) {
            invalid = { error }
          }
        },
        () => {
          for (const retired of retiring) retired.abort.abort()
        },
      )
      if (invalid) fail(invalid.error)
    })
    const request = { abort, promise }
    const pending: Branch<T> = {
      ...branch,
      request,
      collection: {
        ...branch.collection,
        status: branch.collection.loaded ? 'refreshing' : 'loading',
        error: null,
      },
    }
    state.commit(
      (current) => ({
        ...current,
        branches: new Map(current.branches).set(key, pending),
      }),
      () => branch.request?.abort.abort(),
    )
    return promise
  }

  const control: UiTreeControl<T> = {
    get disposed() {
      return state.read().disposed
    },
    collection,
    find: (key) => state.read().nodes.get(key),
    describe: (key) => state.read().descriptions.get(key),
    load: (key) => run(key, false),
    refresh: (key) => run(key, true),
    onLoadError: errors.subscribe,
    dispose() {
      if (participation?.beginDisposal() === false) return
      state.commit(
        (current) => {
          if (current.disposed) return
          const branches = new Map(current.branches)
          for (const [key, branch] of current.branches)
            if (branch.request)
              branches.set(key, {
                ...branch,
                request: undefined,
                collection: settled(branch),
              })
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
