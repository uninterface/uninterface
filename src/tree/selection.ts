import type { UiTreeControl, UiTreeNode } from './control'

type CheckState = 'unchecked' | 'checked' | 'mixed'

interface CheckNode {
  key: string
  children: readonly CheckNode[]
  eligible: boolean
  leaf: boolean
  unloaded: boolean
  allEditableChecked: boolean | undefined
  state: CheckState
}

export function resolveTreeChecks<T>(
  control: UiTreeControl<T>,
  keys: readonly string[],
  pendingBranches: readonly string[] = [],
) {
  const selected = new Set(keys)
  const pending = new Set(pendingBranches)
  const waiting = new Set<string>()
  const addedByPendingCheck: string[] = []
  const nodes = new Map<string, CheckNode>()

  function visit(node: UiTreeNode<T>, inherited: boolean): CheckNode {
    const { key } = node
    const eligible = node.selectable !== false && !node.disabled
    const collection =
      node.children === undefined ? undefined : control.collection(key)
    const leaf = collection === undefined
    const unloaded = collection !== undefined && !collection.loaded
    const leafChecked = leaf && selected.has(key)
    // A pending check only applies to the first load of a branch.
    const covered = inherited || (eligible && !leaf && pending.has(key))
    if (!leaf) selected.delete(key)
    if (covered && eligible) {
      if (leaf && !leafChecked) {
        selected.add(key)
        addedByPendingCheck.push(key)
      }
      if (unloaded) waiting.add(key)
    }
    const children =
      collection?.nodes.map((child) => visit(child, covered)) ?? []
    const editableChildren = children.filter(
      (child) => child.allEditableChecked !== undefined,
    )
    const ownChecked = leafChecked || waiting.has(key)
    const allEditableChecked =
      leaf || unloaded
        ? eligible
          ? ownChecked
          : undefined
        : editableChildren.length
          ? editableChildren.every((child) => child.allEditableChecked)
          : undefined
    const allChecked =
      leaf || unloaded
        ? ownChecked
        : eligible &&
          children.length > 0 &&
          children.every((child) => child.state === 'checked')
    const anyChecked =
      ownChecked || children.some((child) => child.state !== 'unchecked')
    const state = !anyChecked ? 'unchecked' : allChecked ? 'checked' : 'mixed'
    const result: CheckNode = {
      key,
      children,
      eligible,
      leaf,
      unloaded,
      allEditableChecked,
      state,
    }
    nodes.set(key, result)
    return result
  }
  for (const root of control.collection().nodes) visit(root, false)

  function orderLeaves(leaves: Set<string>) {
    const ordered: string[] = []
    const retained = new Set(leaves)
    for (const [key, node] of nodes)
      if (node.leaf && retained.delete(key)) ordered.push(key)
    // Retain unavailable leaf keys across source changes.
    return ordered.concat(
      [...retained]
        .filter((key) => control.describe(key)?.children === undefined)
        .sort(),
    )
  }

  function toggle(key: string) {
    const leaves = new Set(selected)
    const branches = new Set(waiting)
    const target = nodes.get(key)
    if (target?.eligible && target.allEditableChecked !== undefined) {
      const check = !target.allEditableChecked
      function apply(node: CheckNode) {
        if (node.eligible && (node.leaf || node.unloaded)) {
          const set = node.leaf ? leaves : branches
          if (check) set.add(node.key)
          else set.delete(node.key)
        }
        for (const child of node.children) apply(child)
      }
      apply(target)
    }
    return { keys: orderLeaves(leaves), pending: [...branches] }
  }

  return {
    keys: orderLeaves(selected),
    pending: [...waiting],
    addedByPendingCheck,
    state: (key: string) => nodes.get(key)?.state,
    canToggle(key: string) {
      const node = nodes.get(key)
      return !!node?.eligible && node.allEditableChecked !== undefined
    },
    toggle,
  }
}
