import { shallowRef } from 'vue'
import { createUiAtomicSnapshot } from '../state/atomic-snapshot'

export type EditingRecords = Map<EditingState<object>, object>

/** Explicitly coordinated editors share a publication. Each keeps its local
 * records so detaching a subtree leaves its latest drafts independently usable. */
export class EditingState<S extends object> {
  private readonly parent = shallowRef<{
    state: EditingState<object>
    disabled: () => boolean
  }>()
  private readonly children = new Set<EditingState<object>>()
  private local = createUiAtomicSnapshot<{ records: EditingRecords }>({
    records: new Map(),
  })

  constructor(private readonly initial: S) {}

  get owner(): EditingState<object> {
    return this.parent.value?.state.owner ?? this
  }

  get lease() {
    return this.parent.value
  }

  get disabled(): boolean {
    return this.parent.value?.disabled() ?? false
  }

  read(): S {
    return (this.find(this) ?? this.initial) as S
  }

  private find(key: EditingState<object>): object | undefined {
    return (
      this.parent.value?.state.find(key) ?? this.local.read().records.get(key)
    )
  }

  stage(records: EditingRecords, value: S) {
    records.set(this, value)
  }

  update(prepare: (current: S) => S | undefined) {
    const previous = this.read()
    const next = prepare(previous)
    if (!next || next === previous) return false
    return this.publish((records) => this.stage(records, next))
  }

  publish(stage: (records: EditingRecords) => void, effects?: () => void) {
    return this.owner.local.commit(({ records }) => {
      const next = new Map(records)
      stage(next)
      return { records: next }
    }, effects)
  }

  attach(parent: EditingState<object>, disabled = () => false) {
    const lease = { state: parent, disabled }
    parent.children.add(this)
    const detach = () => {
      if (this.parent.value !== lease) return
      const owner = this.owner
      const retained = new Map<EditingState<object>, object>()
      const capture = (node: EditingState<object>) => {
        retained.set(node, node.read())
        node.children.forEach(capture)
      }
      capture(this)
      // Seed the detached publication before releasing the old projection.
      const previous = owner.local.read().records
      this.local = createUiAtomicSnapshot({ records: retained })
      parent.children.delete(this)
      try {
        this.parent.value = undefined
      } finally {
        owner.local.commit(({ records }) => {
          let next: EditingRecords | undefined
          for (const node of retained.keys()) {
            if (
              node.owner !== owner &&
              previous.get(node) === records.get(node) &&
              records.has(node)
            )
              (next ??= new Map(records)).delete(node)
          }
          return next && { records: next }
        })
      }
    }
    try {
      this.parent.value = lease
    } catch (error) {
      detach()
      throw error
    }
    return detach
  }
}

export function runEditingEffects(effects: readonly (() => void)[]) {
  const errors: unknown[] = []
  for (const effect of effects) {
    try {
      effect()
    } catch (error) {
      errors.push(error)
    }
  }
  if (errors.length === 1) throw errors[0]
  if (errors.length)
    throw new AggregateError(
      errors,
      'Editing effects failed after publication.',
    )
}
