import { prepareLifetime, type UiLifetimeParticipation } from './participation'
import { effectScope, watch } from 'vue'
import {
  createUiFieldControl,
  fieldValidation,
  type UiFieldControl,
  type FieldValidationAuthority,
  type PreparedFieldValue,
} from './field'
import { claimFormFields } from './form-fields'
import { runEditingEffects } from './editing-state'
import { copy } from './value'
import type { UiParseResult } from './codec'

export interface UiRecordValueControl<T extends Record<string, any>> {
  readonly field: UiFieldControl<T>
  readonly fields: { readonly [K in keyof T]: UiFieldControl<T[K], any> }
  dispose(): void
}

/** A fixed business record contributes one field to its parent, not a nested form. */
export function createUiRecordValueControl<T extends Record<string, any>>(
  initialValue: T,
  fields: { [K in keyof T]: UiFieldControl<NoInfer<T[K]>, any> },
  options: UiLifetimeParticipation<UiRecordValueControl<NoInfer<T>>> = {},
): UiRecordValueControl<T> {
  const participation = prepareLifetime<UiRecordValueControl<T>>(options)
  const entries = Object.entries(fields) as [
    keyof T,
    UiFieldControl<any, any>,
  ][]
  const effects = effectScope(true)
  let disposed = false
  async function parse(
    authority?: FieldValidationAuthority,
  ): Promise<UiParseResult<T>> {
    if (disposed)
      return {
        ok: false,
        issue: { namespace: 'uninterface', key: 'listValueChanged' },
      }
    const revision = field.state.revision
    const results = await Promise.all(
      entries.map(async ([, child]) => {
        if (authority && !authority.isCurrent()) return
        if (authority) return fieldValidation(child).validateDraft(authority)
        const revision = child.state.revision
        const result = await child.read()
        return { result, isCurrent: () => revision === child.state.revision }
      }),
    )
    if (
      disposed ||
      (authority && !authority.isCurrent()) ||
      revision !== field.state.revision ||
      results.some((result) => !result?.isCurrent())
    )
      return {
        ok: false,
        issue: { namespace: 'uninterface', key: 'listValueChanged' },
      }
    const value = {} as T
    let failure: UiParseResult<T> | undefined
    results.forEach((result, index) => {
      if (result!.result.ok)
        value[entries[index][0]] = copy(result!.result.value)
      else failure ??= result!.result
    })
    return failure ?? { ok: true, value }
  }
  const field = createUiFieldControl(initialValue, {
    format(value) {
      if (
        !value ||
        typeof value !== 'object' ||
        entries.some(([name]) => !Object.hasOwn(value, name))
      )
        throw new Error('A record value must supply every composed field.')
      return copy(value)
    },
    parse: () => parse(),
  })
  const releaseClaim = claimFormFields(entries, field)
  const stopParser = fieldValidation(field).useValidationParser(
    (_, authority) => parse(authority),
  )
  const stopDirty = field.trackDraft(() =>
    entries.some(([, child]) => child.dirty.value),
  )
  const validationStops: (() => void)[] = []
  fieldValidation(field).coordinateValues((value, kind, current) => {
    if (disposed) throw new Error('Record value control has been disposed.')
    if (
      !value ||
      typeof value !== 'object' ||
      entries.some(([name]) => !Object.hasOwn(value, name))
    )
      throw new Error('A record value must supply every composed field.')
    const commits: PreparedFieldValue[] = []
    try {
      for (const [name, child] of entries) {
        if (!current() || disposed) break
        commits.push(
          kind === 'set'
            ? fieldValidation(child).prepareDraft((value as T)[name])
            : kind === 'reset'
              ? fieldValidation(child).prepareRestore((value as T)[name])
              : fieldValidation(child).prepareAccept((value as T)[name]),
        )
      }
    } catch (error) {
      commits.forEach((commit) => commit.discard())
      throw error
    }
    return {
      isCurrent: () => !disposed && commits.every((plan) => plan.isCurrent()),
      stage: (records, batch) =>
        commits.forEach((plan) => plan.stage(records, batch)),
      notify: (batch) =>
        runEditingEffects(commits.map((plan) => () => plan.notify(batch))),
      discard: () => runEditingEffects(commits.map((plan) => plan.discard)),
    }
  })
  function dispose() {
    if (disposed || participation?.beginDisposal() === false) return
    disposed = true
    // Locking and invalidation can notify synchronous observers. A failed
    // observer must not leave any borrowed field attached to this record.
    runEditingEffects([
      () => effects.stop(),
      ...validationStops,
      stopParser,
      stopDirty,
      () => fieldValidation(field).invalidate(),
      () => fieldValidation(field).lock(),
      ...entries.map(
        ([, child]) =>
          () =>
            fieldValidation(child).invalidate(),
      ),
      releaseClaim,
    ])
  }
  try {
    field.accept(initialValue)
    effects.run(() => {
      for (const [key, child] of entries) {
        validationStops.push(
          fieldValidation(child).onValidated(() => {
            if (!disposed) return fieldValidation(field).notifyValidated()
          }),
        )
        watch(
          () => child.state.revision,
          () => {
            const batch = fieldValidation(child).publication.read().batch
            if (
              !disposed &&
              (!batch ||
                batch !== fieldValidation(field).publication.read().batch)
            )
              field.notifyDraftChanged({
                parts: [String(key)],
                origin: child.state.lastDraftChange?.origin,
              })
          },
          { flush: 'sync' },
        )
      }
    })
  } catch (error) {
    dispose()
    throw error
  }
  const control: UiRecordValueControl<T> = Object.freeze({
    field,
    fields: Object.freeze({ ...fields }),
    dispose,
  })
  participation?.connect(control)
  return control
}
