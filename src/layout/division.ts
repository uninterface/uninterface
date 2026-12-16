import {
  prepareLifetime,
  type UiLifetimeParticipation,
} from '../controls/participation'
import { cloneVNode, shallowReactive, type VNode } from 'vue'

export type UiDivisionValue = 'content' | 'preferred' | number
export type UiLayoutDivision =
  | 'content'
  | 'preferred'
  | 'equal'
  | readonly UiDivisionValue[]
  | UiDivisionBinding

const target = Symbol('division')
const marker = 'data-ui-internal-division'
const declaration = Symbol('item')
export interface UiDivisionBinding {
  readonly [target]: () => ReadonlyMap<string, UiDivisionValue>
}
export type UiDivisionItemBinding = {
  readonly [marker]: {
    readonly [declaration]: {
      readonly owner: UiDivisionBinding
      readonly key: string
      readonly fallback: UiDivisionValue
    }
  }
}

export interface UiDivisionControl {
  readonly bindings: {
    readonly division: UiDivisionBinding
    item(key: string, fallback?: UiDivisionValue): UiDivisionItemBinding
  }
  set(key: string, value: UiDivisionValue): void
  reset(key: string): void
  resetAll(): void
  dispose(): void
}

function checkKey(key: string) {
  if (typeof key !== 'string' || !key.trim())
    throw new Error('UiLayout: division requires a nonblank string key.')
}

export function checkAllocation(value: UiDivisionValue, key: string) {
  if (
    value !== 'content' &&
    value !== 'preferred' &&
    !(typeof value === 'number' && Number.isFinite(value) && value > 0)
  )
    throw new Error(
      `UiLayout: division for "${key}" requires a positive finite share, "content" or "preferred".`,
    )
}

export function createUiDivisionControl(
  options: UiLifetimeParticipation<UiDivisionControl> = {},
): UiDivisionControl {
  const participation = prepareLifetime<UiDivisionControl>(options)
  const overrides = shallowReactive(new Map<string, UiDivisionValue>())
  let disposed = false
  function active() {
    if (disposed || participation?.ending)
      throw new Error('UiLayout: division control is disposed.')
    return overrides
  }
  const division = Object.freeze({ [target]: active })
  const control: UiDivisionControl = {
    bindings: Object.freeze({
      division,
      item(key: string, fallback: UiDivisionValue = 'content') {
        active()
        checkKey(key)
        checkAllocation(fallback, key)
        return Object.freeze({
          [marker]: Object.freeze({
            [declaration]: Object.freeze({ owner: division, key, fallback }),
            // A native element outside a receiving layout must not serialize
            // this opaque token as a data attribute.
            [Symbol.toPrimitive]() {
              throw new Error(
                'UiLayout: place a division item on a direct child of its layout.',
              )
            },
          }),
        })
      },
    }),
    set(key, value) {
      active()
      checkKey(key)
      checkAllocation(value, key)
      overrides.set(key, value)
    },
    reset(key) {
      active()
      checkKey(key)
      overrides.delete(key)
    },
    resetAll() {
      active().clear()
    },
    dispose() {
      if (participation?.beginDisposal() === false) return
      if (disposed) return
      disposed = true
      overrides.clear()
    },
  }
  participation?.connect(control)
  return control
}

function hasDivisionItem(node: VNode) {
  return !!node.props && Object.hasOwn(node.props, marker)
}

function readItem(token: UiDivisionItemBinding[typeof marker] | undefined) {
  return token?.[declaration]
}

function bindingError(key?: string) {
  const item = key === undefined ? 'an item' : `item "${key}"`
  return new Error(`UiLayout: ${item} requires its own division binding.`)
}

export function assertNoDivisionItem(
  node: VNode,
  placement: 'separator' | 'ordinary',
) {
  if (!hasDivisionItem(node)) return
  const key = readItem(node.props![marker])?.key
  if (placement === 'ordinary') throw bindingError(key)
  const detail = key === undefined ? '' : ` with key "${key}"`
  throw new Error(
    `UiLayout: a separator cannot receive a division item${detail}.`,
  )
}

// Consume only our metadata on the layout's local participant records.
// cloneVNode preserves Vue's normalized refs, directives and compiled slots.
// Its extraProps argument merges keys, so omit the marker on a fresh snapshot.
// https://vuejs.org/api/render-function.html#clonevnode
export function resolveDivision(
  policy: UiLayoutDivision | undefined,
  children: readonly { key: string; node?: VNode }[],
) {
  if (!policy || typeof policy !== 'object' || Array.isArray(policy)) {
    for (const { node } of children)
      if (node) assertNoDivisionItem(node, 'ordinary')
    return { division: policy }
  }
  const binding = policy as UiDivisionBinding
  if (typeof binding[target] !== 'function')
    throw new Error('UiLayout: unsupported division binding.')
  const overrides = binding[target]()
  const keys = new Map<number, string>()
  const used = new Set<string>()
  const values: UiDivisionValue[] = []
  for (const [index, child] of children.entries()) {
    if (!child.node || !hasDivisionItem(child.node)) {
      values.push('content')
      continue
    }
    const { [marker]: token, ...props } = child.node.props!
    const item = readItem(token)
    if (item?.owner !== binding) throw bindingError(item?.key)
    checkKey(item.key)
    checkAllocation(item.fallback, item.key)
    if (used.has(item.key))
      throw new Error(`UiLayout: duplicate division key "${item.key}".`)
    used.add(item.key)
    keys.set(index, item.key)
    values.push(overrides.get(item.key) ?? item.fallback)
    child.node = cloneVNode({ ...child.node, props })
  }
  return {
    division: values.every((v) => v === 'content')
      ? ('content' as const)
      : values,
    keys,
  }
}
