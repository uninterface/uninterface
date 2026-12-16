import { prepareLifetime, type UiLifetimeParticipation } from './participation'
import type { UiMessageDescriptor } from '../i18n/types'
import { computed, effectScope, watch } from 'vue'
import {
  UiFormSubmissionError,
  UiFormSubmissionStateError,
} from './submission-error'
import { scopeButtonBinding, type UiButtonBinding } from '../bindings/button'
import {
  fieldValidation,
  publishFieldValues,
  type UiFieldControl,
  type FieldValidationAuthority,
  type PreparedFieldValue,
} from './field'
import type { UiValidationRule } from './validation'
import { copy } from './value'
import { claimFormFields, stageFormValidationRetirement } from './form-fields'

import { EditingState, runEditingEffects } from './editing-state'
import { reportObserverError } from '../state/atomic-snapshot'

type Fields<T> = { [K in keyof T]: UiFieldControl<T[K], any> }
const clearOutcome = { outcome: 'idle' as const, failure: '', error: null }
const clearValidity = () => ({ validity: 'unchecked' as const, issues: [] })

export function createUiFormControl<T extends Record<string, any>>(
  fields: Fields<T>,
  options: {
    rules?: UiValidationRule<T>[]
    acceptOnSave?: boolean
  } & UiLifetimeParticipation<UiFormControl<NoInfer<T>>> = {},
) {
  const participation = prepareLifetime<UiFormControl<T>>(options)
  const control = buildForm(fields, options, participation)
  participation?.connect(control)
  return control
}

function buildForm<T extends Record<string, any>>(
  fields: Fields<T>,
  options: { rules?: UiValidationRule<T>[]; acceptOnSave?: boolean },
  participation?: { readonly ending: boolean; beginDisposal(): boolean },
) {
  const entries = (
    Object.entries(fields) as [keyof T, UiFieldControl<any, any>][]
  ).map(([name, field]) => ({ name, field, session: fieldValidation(field) }))
  type ValidationResult = { value: T | undefined; isCurrent(): boolean }
  type Validation = FieldValidationAuthority & {
    promise: Promise<ValidationResult | undefined>
  }
  type FormRecord = {
    disposed: boolean
    submission?: object
    validation?: Validation
    validating: boolean
    validity: 'unchecked' | 'valid' | 'invalid'
    outcome: 'idle' | 'invalid' | 'saved' | 'failed'
    failure: string
    error: unknown
    issues: (string | UiMessageDescriptor)[]
    resetRevision: number
    batch?: object
  }
  const publication = new EditingState<FormRecord>({
    disposed: false,
    validating: false,
    ...clearValidity(),
    ...clearOutcome,
    resetRevision: 0,
  })
  const data = () => publication.read()
  const state = Object.freeze({
    get pending() {
      return !!data().submission
    },
    get validating() {
      return data().validating
    },
    get validity() {
      return data().validity
    },
    get outcome() {
      return data().outcome
    },
    get failure() {
      return data().failure
    },
    get error() {
      return data().error
    },
    get issues() {
      return data().issues
    },
    get resetRevision() {
      return data().resetRevision
    },
  })
  // Field restrictions project the same submission claim used by the form.
  const releaseFields = claimFormFields(Object.entries(fields), undefined, {
    state: publication,
    disabled: () => state.pending,
  })
  const effects = effectScope(true)
  const resetListeners = new Set<() => void>()
  const bindingScope = Symbol('form buttons')
  const makeButtonBinding = (type: 'submit' | 'reset'): UiButtonBinding =>
    scopeButtonBinding(
      Object.freeze({
        target: 'button' as const,
        type,
        get disabled() {
          return data().disposed || state.pending
        },
        get loading() {
          return type === 'submit' && !data().disposed && state.pending
        },
      }),
      bindingScope,
    )
  const bindings = Object.freeze({
    submitButton: makeButtonBinding('submit'),
    resetButton: makeButtonBinding('reset'),
  })
  try {
    effects.run(() =>
      entries.forEach(({ field, session }) =>
        watch(
          () => field.state.revision,
          () => {
            const batch = session.publication.read().batch
            publication.update((value) =>
              value.disposed || (batch && batch === value.batch)
                ? undefined
                : {
                    ...value,
                    ...clearValidity(),
                    ...(value.submission ? {} : clearOutcome),
                  },
            )
          },
          { flush: 'sync' },
        ),
      ),
    )
  } catch (error) {
    effects.stop()
    releaseFields()
    throw error
  }

  function startValidation(submission?: object): Validation {
    const current = () => !data().disposed && data().validation === validation
    let publicationFailure: { error: unknown } | undefined
    const run = async (): Promise<ValidationResult | undefined> => {
      let isCurrent = current
      try {
        if (!current()) return
        if (publicationFailure) throw publicationFailure.error
        const settled = await Promise.allSettled(
          entries.map(({ session }) =>
            current() ? session.validate(validation) : undefined,
          ),
        )
        if (!current()) return
        if (
          settled.some(
            (entry) =>
              entry.status === 'fulfilled' && !entry.value?.isCurrent(),
          )
        )
          return
        const rejected = settled.find((entry) => entry.status === 'rejected')
        if (rejected?.status === 'rejected') throw rejected.reason
        const snapshots = settled.map((entry) =>
          entry.status === 'fulfilled' ? entry.value : undefined,
        )
        isCurrent = () =>
          current() && snapshots.every((snapshot) => snapshot?.isCurrent())
        const model = {} as T
        let valid = true
        snapshots.forEach((snapshot, index) => {
          if (snapshot!.result.ok)
            model[entries[index].name] = copy(snapshot!.result.value)
          else valid = false
        })
        const issues: (string | UiMessageDescriptor)[] = []
        if (valid) {
          for (const rule of options.rules ?? []) {
            if (!isCurrent()) return
            const value = copy(model)
            if (!isCurrent()) return
            const issue = await rule(value)
            if (issue) issues.push(issue)
          }
        }
        if (!isCurrent()) return
        const accepted = valid && !issues.length
        publication.update((value) => ({
          ...value,
          issues,
          validity: accepted ? 'valid' : 'invalid',
          validating: false,
        }))
        return { value: accepted ? model : undefined, isCurrent }
      } catch (error) {
        if (isCurrent()) throw error
      } finally {
        if (current() && data().validating) {
          try {
            publication.update((value) => ({ ...value, validating: false }))
          } catch (error) {
            reportObserverError(error)
          }
        }
      }
    }
    let resolve!: (value: Promise<ValidationResult | undefined>) => void
    const promise = new Promise<ValidationResult | undefined>((done) => {
      resolve = done
    })
    const validation: Validation = {
      promise,
      owner: publication,
      isCurrent: current,
    }
    try {
      publication.update((value) => ({
        ...value,
        ...clearOutcome,
        ...clearValidity(),
        submission,
        validation,
        validating: true,
      }))
    } catch (error) {
      publicationFailure = { error }
    }
    resolve(run())
    return validation
  }

  async function validate(): Promise<boolean> {
    if (data().disposed || participation?.ending)
      throw new Error('Cannot validate a disposed form control.')
    const operation = data().submission ? data().validation! : startValidation()
    const result = await operation.promise
    return Boolean(result?.isCurrent() && result.value !== undefined)
  }

  function settle(submission: object, update: Partial<FormRecord>) {
    publication.update((value) =>
      value.submission === submission
        ? {
            ...value,
            ...update,
            submission: undefined,
            validating: false,
          }
        : undefined,
    )
  }

  return {
    bindings,
    fields,
    state,
    dirty: computed(() => entries.some(({ field }) => field.dirty.value)),
    validate,
    async submit<R>(
      onSubmit: (value: T) => Promise<R>,
      submission: { accept?: (result: R, submitted: T) => T } = {},
    ): Promise<R> {
      if (data().disposed || participation?.ending)
        throw new UiFormSubmissionStateError('disposed')
      if (state.pending) throw new UiFormSubmissionStateError('pending')
      const attempt = {}
      const owns = () => data().submission === attempt && !data().disposed
      let isCurrent = owns
      let invalid = false
      let interruption: UiFormSubmissionStateError | undefined
      const obsolete = (options?: ErrorOptions) =>
        (interruption = new UiFormSubmissionStateError(
          data().disposed ? 'disposed' : 'obsolete',
          options,
        ))
      try {
        const validated = await startValidation(attempt).promise
        if (!validated?.isCurrent()) throw obsolete()
        isCurrent = () => owns() && validated.isCurrent()
        if (validated.value === undefined) {
          invalid = true
          throw new UiFormSubmissionError({
            stage: 'validate',
            message: '',
            fields: Object.fromEntries(
              entries.flatMap(({ name, field }) =>
                field.state.issue === null ? [] : [[name, [field.state.issue]]],
              ),
            ),
          })
        }
        const model = validated.value
        const submitted = copy(model)
        if (!isCurrent()) throw obsolete()
        const result = await onSubmit(submitted)
        if (!isCurrent()) throw obsolete()
        const mapper = submission.accept
        const mapperInput = mapper ? copy(model) : model
        if (!isCurrent()) throw obsolete()
        const accepted = mapper
          ? copy(mapper(result, mapperInput))
          : options.acceptOnSave
            ? model
            : undefined
        if (!isCurrent()) throw obsolete()
        if (mapper && accepted === undefined)
          throw new Error(
            'Canonical form acceptance requires a complete model.',
          )
        const saved = {
          submission: undefined,
          validating: false,
          validity: 'valid',
          outcome: 'saved',
        } as const
        if (accepted === undefined) {
          try {
            settle(attempt, saved)
          } catch (error) {
            reportObserverError(error)
          }
          return result
        }
        if (
          !accepted ||
          typeof accepted !== 'object' ||
          entries.some(({ name }) => !Object.hasOwn(accepted, name))
        )
          throw new Error(
            'Canonical form acceptance requires a complete model.',
          )

        const plans: PreparedFieldValue[] = []
        let committed = false
        try {
          for (const { name, session } of entries) {
            if (!isCurrent()) throw obsolete()
            plans.push(session.prepareAccept(accepted[name]))
          }
          if (!isCurrent()) throw obsolete()
          try {
            const published = publishFieldValues(
              publication,
              plans,
              (records, batch) => {
                publication.stage(records, { ...data(), ...saved, batch })
              },
              () => {
                committed = true
              },
            )
            if (!published) throw obsolete()
          } catch (error) {
            if (!committed) throw error
            reportObserverError(error)
          }
        } finally {
          runEditingEffects(plans.map((plan) => plan.discard))
        }
        return result
      } catch (error) {
        if (interruption && error === interruption) throw error
        if (!isCurrent()) throw obsolete({ cause: error })
        const mapped =
          error instanceof UiFormSubmissionError ? error : undefined
        const issues =
          invalid || !mapped
            ? []
            : entries.flatMap(({ name, session }) => {
                const issue = Object.hasOwn(mapped.fields, name)
                  ? mapped.fields[name as string]?.[0]
                  : undefined
                return issue === undefined ? [] : [{ session, issue }]
              })
        if (!isCurrent()) throw obsolete({ cause: error })
        try {
          publication.publish((records) => {
            for (const { session, issue } of issues)
              session.stageIssue(records, issue)
            publication.stage(records, {
              ...data(),
              submission: undefined,
              validation: undefined,
              validating: false,
              outcome: invalid ? 'invalid' : 'failed',
              error,
              failure: mapped?.message ?? '',
              validity: issues.length ? 'invalid' : data().validity,
            })
          })
        } catch (observer) {
          reportObserverError(observer)
        }
        throw error
      } finally {
        try {
          settle(attempt, {})
        } catch (error) {
          reportObserverError(error)
        }
      }
    },
    /** Observe accepted resets from native and programmatic operations. */
    onReset(listener: () => void) {
      if (data().disposed || participation?.ending)
        throw new Error('Cannot subscribe to a disposed form control.')
      resetListeners.add(listener)
      return () => {
        resetListeners.delete(listener)
      }
    },
    reset() {
      if (data().disposed || participation?.ending)
        throw new Error('Cannot reset a disposed form control.')
      if (state.pending) return
      const resetRevision = data().resetRevision
      const revisions = entries.map(({ field }) => field.state.revision)
      const current = () =>
        !data().disposed &&
        !state.pending &&
        data().resetRevision === resetRevision &&
        entries.every(
          ({ field }, index) => field.state.revision === revisions[index],
        )
      const plans: PreparedFieldValue[] = []
      try {
        for (const { session } of entries) {
          if (!current()) return
          plans.push(session.prepareReset())
        }
        if (!current()) return
        const listeners = [...resetListeners]
        publishFieldValues(
          publication,
          plans,
          (records, batch) => {
            publication.stage(records, {
              ...data(),
              ...clearValidity(),
              ...clearOutcome,
              validation: undefined,
              validating: false,
              resetRevision: resetRevision + 1,
              batch,
            })
          },
          () => {
            const errors: unknown[] = []
            for (const listener of listeners) {
              if (data().disposed || data().resetRevision !== resetRevision + 1)
                break
              if (!resetListeners.has(listener)) continue
              try {
                listener()
              } catch (error) {
                errors.push(error)
              }
            }
            if (errors.length)
              throw new AggregateError(
                errors,
                'Form reset listeners failed after reset.',
              )
          },
        )
      } finally {
        runEditingEffects(plans.map((plan) => plan.discard))
      }
    },
    dispose() {
      if (data().disposed || participation?.beginDisposal() === false) return
      effects.stop()
      resetListeners.clear()
      try {
        publication.publish((records) => {
          for (const { field } of entries)
            stageFormValidationRetirement(records, field, publication)
          publication.stage(records, {
            ...data(),
            disposed: true,
            submission: undefined,
            validation: undefined,
            validating: false,
          })
        }, releaseFields)
      } catch (error) {
        reportObserverError(error)
      }
    },
  }
}

export type UiFormControl<T extends Record<string, any> = any> = ReturnType<
  typeof buildForm<T>
>
