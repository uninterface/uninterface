import {
  computed,
  shallowReactive,
  shallowReadonly,
  shallowRef,
  toRaw,
} from 'vue'
import { requireUiText, type UiTextSource } from '../text/source'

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
  dispose(): void
}

interface Branch<T> {
  source: UiTreeSource<T>
  state: { -readonly [K in keyof UiTreeCollection<T>]: UiTreeCollection<T>[K] }
  request?: { abort: AbortController; promise: Promise<void> }
}

type LoadErrorListener = (error: Error, key?: string) => void
const loadErrorListeners = new WeakMap<object, Set<LoadErrorListener>>()

export function listenForTreeLoadErrors<T>(
  control: UiTreeControl<T>,
  listener: LoadErrorListener,
) {
  const listeners = loadErrorListeners.get(toRaw(control))
  listeners?.add(listener)
  return () => listeners?.delete(listener)
}

export function createUiTreeControl<T>(
  source: UiTreeSource<T>,
): UiTreeControl<T> {
  const disposed = shallowRef(false)
  const branches = shallowReactive(new Map<string | undefined, Branch<T>>())
  const descriptions = shallowReactive(new Map<string, UiTreeNode<T>>())
  const listeners = new Set<LoadErrorListener>()

  function makeBranch(source: UiTreeSource<T>): Branch<T> {
    const loaded = typeof source !== 'function'
    return {
      source,
      state: shallowReactive({
        nodes: loaded ? source : [],
        loaded,
        status: loaded ? 'ready' : 'idle',
        error: null,
      }),
    }
  }
  branches.set(undefined, makeBranch(source))

  function index(replacement?: {
    key: string | undefined
    nodes: readonly UiTreeNode<T>[]
  }) {
    const nodesByKey = new Map<string, UiTreeNode<T>>()
    function walk(nodes: readonly UiTreeNode<T>[]) {
      if (!Array.isArray(nodes))
        throw new Error('Tree source must return an array.')
      for (const node of nodes) {
        if (!node || typeof node.key !== 'string' || !node.key)
          throw new Error('Tree nodes require a nonempty string key.')
        if (nodesByKey.has(node.key))
          throw new Error(`Duplicate or cyclic tree node: ${node.key}`)
        requireUiText(node.label, `Tree node ${node.key} requires a label.`)
        nodesByKey.set(node.key, node)
        if (node.children === undefined) continue
        if (replacement && replacement.key === node.key) {
          walk(replacement.nodes)
          continue
        }
        const cached = branches.get(node.key)
        if (cached && cached.source === node.children) walk(cached.state.nodes)
        else if (typeof node.children !== 'function') walk(node.children)
      }
    }
    walk(
      replacement && replacement.key === undefined
        ? replacement.nodes
        : branches.get(undefined)!.state.nodes,
    )
    return nodesByKey
  }

  function reconcile(nodes: Map<string, UiTreeNode<T>>) {
    for (const [key, node] of nodes) descriptions.set(key, node)
    for (const [key, branch] of branches) {
      if (key !== undefined && nodes.get(key)?.children !== branch.source) {
        branch.request?.abort.abort()
        branches.delete(key)
      }
    }
  }

  const nodes = computed(() => index())
  reconcile(nodes.value)
  function branchFor(key?: string) {
    const existing = branches.get(key)
    if (existing) return existing
    const children =
      key === undefined ? undefined : nodes.value.get(key)?.children
    if (children === undefined) throw new Error(`Unknown tree branch: ${key}`)
    const branch = makeBranch(children)
    branches.set(key, branch)
    return branch
  }

  function run(key: string | undefined, refresh: boolean): Promise<void> {
    if (disposed.value) return Promise.resolve()
    const branch = branchFor(key)
    if (!refresh) {
      if (branch.request) return branch.request.promise
      if (branch.state.status !== 'idle') return Promise.resolve()
    }
    if (typeof branch.source !== 'function') return Promise.resolve()
    const source = branch.source
    branch.request?.abort.abort()
    const abort = new AbortController()
    branch.state.status = branch.state.loaded ? 'refreshing' : 'loading'
    branch.state.error = null
    const current = () => !disposed.value && !abort.signal.aborted
    const promise = Promise.resolve().then(async () => {
      if (!current()) return
      let failure: Error | undefined
      try {
        const result = await source({ signal: abort.signal })
        if (!current()) return
        const next = index({ key, nodes: result })
        branch.state.nodes = result
        branch.state.loaded = true
        reconcile(next)
        branch.state.status = 'ready'
      } catch (error) {
        if (!current()) return
        failure =
          error instanceof Error
            ? error
            : new Error('Tree source failed to load.', { cause: error })
        branch.state.error = failure
        branch.state.status = 'error'
      } finally {
        if (current()) branch.request = undefined
      }
      if (failure && current()) {
        for (const listener of [...listeners]) listener(failure, key)
      }
    })
    branch.request = { abort, promise }
    return promise
  }

  const control: UiTreeControl<T> = {
    get disposed() {
      return disposed.value
    },
    collection: (key) => shallowReadonly(branchFor(key).state),
    find: (key) => nodes.value.get(key),
    describe: (key) => descriptions.get(key),
    load: (key) => run(key, false),
    refresh: (key) => run(key, true),
    dispose() {
      if (disposed.value) return
      disposed.value = true
      listeners.clear()
      for (const branch of branches.values()) {
        if (!branch.request) continue
        branch.request.abort.abort()
        branch.request = undefined
        branch.state.status = branch.state.loaded ? 'ready' : 'idle'
      }
    },
  }
  loadErrorListeners.set(control, listeners)
  return control
}
