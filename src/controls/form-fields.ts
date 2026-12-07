import { toRaw } from 'vue'
import { fieldValidation, type UiFieldControl } from './field'
import {
  EditingState,
  runEditingEffects,
  type EditingRecords,
} from './editing-state'

// Coordination claims do not transfer the business owner's field lifetime.
const children = new WeakMap<
  UiFieldControl<any, any>,
  Set<UiFieldControl<any, any>>
>()
export function isFieldClaimed(field: UiFieldControl<any, any>) {
  return owners.has(toRaw(field))
}

const owners = new WeakMap<UiFieldControl<any, any>, symbol>()

export function claimFormFields(
  entries: readonly (readonly [PropertyKey, UiFieldControl<any, any>])[],
  parent?: UiFieldControl<any, any>,
  publication?: { state: EditingState<object>; disabled(): boolean },
): () => void {
  const fields = new Map<UiFieldControl<any, any>, PropertyKey>()
  // Check every candidate before installing any claim.
  for (const [name, candidate] of entries) {
    const field = toRaw(candidate)
    fieldValidation(field)
    if (fields.has(field))
      throw new Error(
        `Form field "${String(name)}" duplicates "${String(fields.get(field))}".`,
      )
    if (owners.has(field))
      throw new Error(
        `Form field "${String(name)}" already participates in another form.`,
      )
    if (parent) {
      const target = toRaw(parent)
      const seen = new Set<UiFieldControl<any, any>>()
      const reaches = (node: UiFieldControl<any, any>): boolean => {
        if (node === target) return true
        if (seen.has(node)) return false
        seen.add(node)
        return [...(children.get(node) ?? [])].some(reaches)
      }
      if (reaches(field)) throw new Error('Cyclic field participation.')
    }
    fields.set(field, name)
  }
  const owner = Symbol('form field participation')
  for (const field of fields.keys()) owners.set(field, owner)
  const parentField = parent && toRaw(parent)
  if (parentField) {
    const descendants = children.get(parentField) ?? new Set()
    for (const field of fields.keys()) descendants.add(field)
    children.set(parentField, descendants)
  }
  const coordinator =
    publication ??
    (parent && {
      state: fieldValidation(parent).publication,
      disabled: () => parent.state.effectiveDisabled,
    })
  const detach = new Map<UiFieldControl<any, any>, () => void>()
  const release = () =>
    runEditingEffects(
      [...fields.keys()].map((field) => () => {
        if (owners.get(field) !== owner) return
        try {
          detach.get(field)?.()
        } finally {
          owners.delete(field)
          if (parentField) children.get(parentField)?.delete(field)
        }
      }),
    )
  try {
    if (coordinator)
      for (const field of fields.keys())
        detach.set(
          field,
          fieldValidation(field).publication.attach(
            coordinator.state,
            coordinator.disabled,
          ),
        )
  } catch (error) {
    release()
    throw error
  }
  return release
}

// A form retires only its own validation through the same explicit claims
// that share its publication. A separately validated child remains live.
export function stageFormValidationRetirement(
  records: EditingRecords,
  field: UiFieldControl<any, any>,
  owner: object,
) {
  const raw = toRaw(field)
  fieldValidation(raw).stageValidationRetirement(records, owner)
  for (const child of children.get(raw) ?? [])
    stageFormValidationRetirement(records, child, owner)
}
