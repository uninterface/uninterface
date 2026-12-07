import type { UiMessageDescriptor } from '../i18n/types'
import { computed, reactive, toRaw, type ComputedRef } from 'vue'
import type { UiCodec, UiParseResult } from './codec'
import type { UiValidationRule } from './validation'
import { copy, uiDefaultInputEquals } from './value'
import {
  EditingState,
  runEditingEffects,
  type EditingRecords,
} from './editing-state'

const equal = uiDefaultInputEquals

type Check = () =>
  | string
  | UiMessageDescriptor
  | null
  | Promise<string | UiMessageDescriptor | null>

export interface UiFieldControlOptions<D> {
  /** Pure draft/baseline comparison for dirty tracking only. */
  inputEquals?: (left: D, right: D) => boolean
  /** Checked drafts normally refresh feedback on change; validate defers to explicit validation. */
  revalidateOn?: 'change' | 'validate'
}

export interface UiFieldDraftChange {
  readonly origin?: 'user' | 'programmatic'
  readonly parts?: readonly string[]
}

export interface UiFieldControl<T = unknown, D = T> {
  state: {
    input: D
    issue: string | UiMessageDescriptor | null
    valid: boolean
    checked: boolean
    /** Business-owned restriction, independent of temporary operation locks. */
    disabled: boolean
    readonly effectiveDisabled: boolean
    validating: boolean
    readonly revision: number
    readonly lastDraftChange:
      | (UiFieldDraftChange & { readonly revision: number })
      | undefined
  }
  dirty: ComputedRef<boolean>
  set(input: D): Promise<void>
  notifyDraftChanged(change?: UiFieldDraftChange): void
  read(): Promise<UiParseResult<T>>
  validate(): Promise<boolean>
  reset(): void
  accept(value: T): void
  addCheck(check: Check): () => void
  trackDraft(isDirty: () => boolean): () => void
}

export interface PreparedFieldValue {
  isCurrent(): boolean
  stage(records: EditingRecords, batch: object): void
  notify(batch: object): void
  discard(): void
}
type FieldValueParticipant = PreparedFieldValue

export function publishFieldValues(
  publication: EditingState<object>,
  plans: readonly PreparedFieldValue[],
  stage?: (records: EditingRecords, batch: object) => void,
  after?: () => void,
  batch = {},
) {
  if (!plans.every((plan) => plan.isCurrent())) return false
  return publication.publish(
    (records) => {
      for (const plan of plans) plan.stage(records, batch)
      stage?.(records, batch)
    },
    () =>
      runEditingEffects([
        ...plans.map((plan) => () => plan.notify(batch)),
        ...(after ? [after] : []),
      ]),
  )
}
type ValueKind = 'set' | 'reset' | 'accept'

// Private coordination preserves the exact validated value for submission.
// Public read() always evaluates a fresh snapshot without publishing feedback.
interface FieldSnapshot {
  result: UiParseResult<any>
  isCurrent(): boolean
}
type FieldIssue = UiFieldControl['state']['issue']
type DraftChange = UiFieldControl['state']['lastDraftChange']
export interface FieldValidationAuthority {
  readonly owner: object
  isCurrent(): boolean
}

type Pass = FieldValidationAuthority & {
  normalize: boolean
  parent?: FieldValidationAuthority
  promise: Promise<FieldSnapshot | undefined>
}
type FieldRecord<D> = {
  baseline: D
  input: D
  issue: FieldIssue
  valid: boolean
  checked: boolean
  validating: boolean
  revision: number
  change?: DraftChange
  pass?: Pass
  // The settled pass can still supply its result until the draft is invalidated.
  validation?: Pass
  // A composed value and its children share this marker only until the next draft edit.
  batch?: object
  // Value lifecycle observers distinguish a write or reset from a draft notification.
  valueWrite?: object
}
const invalidated = {
  valid: false,
  validating: false,
  pass: undefined,
  validation: undefined,
}
const validationSessions = new WeakMap<
  UiFieldControl<any, any>,
  {
    readonly codec: UiCodec<any, any>
    readonly publication: EditingState<FieldRecord<any>>
    inspect(
      input: unknown,
      current?: () => boolean,
    ): Promise<UiParseResult<unknown>>
    validate(
      authority?: FieldValidationAuthority,
    ): Promise<FieldSnapshot | undefined>
    /** Composite parents validate private drafts without rewriting them mid-pass. */
    validateDraft(
      authority?: FieldValidationAuthority,
    ): Promise<FieldSnapshot | undefined>
    prepareAccept(value: unknown): PreparedFieldValue
    prepareReset(): PreparedFieldValue
    prepareRestore(value: unknown): PreparedFieldValue
    prepareDraft(value: unknown): PreparedFieldValue
    prepareSet(input: unknown): PreparedFieldValue
    setDraft(
      input: unknown,
      available?: () => boolean,
    ): { isCurrent(): boolean; pending: Promise<void> } | undefined
    stageIssue(records: EditingRecords, issue: FieldIssue): void
    stageValidationRetirement(records: EditingRecords, owner: object): void
    stageDraftChange(records: EditingRecords, change: UiFieldDraftChange): void
    refreshDraft(batch: object): Promise<void>
    coordinateValues(
      prepare: (
        input: unknown,
        kind: ValueKind,
        current: () => boolean,
      ) => FieldValueParticipant,
    ): () => void
    useValidationParser(
      parser: (
        input: unknown,
        authority: FieldValidationAuthority,
      ) => Promise<UiParseResult<unknown>>,
    ): () => void
    invalidate(): void
    lock(): () => void
    onValueChange(
      listener: (kind: 'set' | 'reset' | 'accept') => void,
    ): () => void
    /** Explicit validation of this field or a logical descendant has settled. */
    onValidated(listener: () => void | Promise<void>): () => void
    notifyValidated(): Promise<void>
  }
>()
export function fieldValidation(field: UiFieldControl<any, any>) {
  const session = validationSessions.get(toRaw(field))
  if (!session)
    throw new Error('Form fields must be created by createUiFieldControl.')
  return session
}

export function createUiFieldControl<T, D = T>(
  initial: T,
  codec: UiCodec<T, D> = {
    parse: (value) => ({ ok: true, value: value as unknown as T }),
    format: (value) => value as unknown as D,
  },
  rules: UiValidationRule<T>[] = [],
  options: UiFieldControlOptions<D> = {},
): UiFieldControl<T, D> {
  const inputEquals = options.inputEquals ?? equal
  const revalidateOn = options.revalidateOn ?? 'change'
  const baseline = copy(codec.format(initial))
  const publication = new EditingState<FieldRecord<D>>({
    baseline,
    input: copy(baseline),
    issue: null,
    valid: false,
    checked: false,
    validating: false,
    revision: 0,
  })
  const record = () => publication.read()
  const locks = reactive(new Set<symbol>())
  const state = reactive({
    disabled: false,
    get effectiveDisabled(): boolean {
      return this.disabled || publication.disabled || locks.size > 0
    },
    get input() {
      return record().input
    },
    set input(input: D) {
      publication.update((value) => ({
        ...value,
        ...invalidated,
        input,
        batch: undefined,
        valueWrite: {},
      }))
    },
    get issue() {
      return record().issue
    },
    set issue(issue: FieldIssue) {
      publication.update((value) => ({ ...value, issue }))
    },
    get valid() {
      return record().valid
    },
    set valid(valid: boolean) {
      publication.update((value) => ({ ...value, valid }))
    },
    get checked() {
      return record().checked
    },
    set checked(checked: boolean) {
      publication.update((value) => ({ ...value, checked }))
    },
    get validating() {
      const value = record()
      return value.validating && value.pass?.isCurrent() !== false
    },
    set validating(validating: boolean) {
      publication.update((value) => ({ ...value, validating }))
    },
    get revision() {
      return record().revision
    },
    get lastDraftChange() {
      return record().change
    },
  }) as UiFieldControl<T, D>['state']
  const checks = new Set<Check>()
  // Internal composition lifecycle, distinct from validation/draft revisions.
  const valueListeners = new Set<(kind: 'set' | 'reset' | 'accept') => void>()
  const validationListeners = new Set<() => void | Promise<void>>()
  const notifyValidated = async (current = () => true) => {
    await Promise.all(
      [...validationListeners].map((listener) =>
        current() ? listener() : undefined,
      ),
    )
  }
  let prepareParticipant:
    | ((
        input: D,
        kind: ValueKind,
        current: () => boolean,
      ) => FieldValueParticipant)
    | undefined
  const draftTrackers = new Set<() => boolean>()
  let validationParser:
    | ((
        input: D,
        authority: FieldValidationAuthority,
      ) => Promise<UiParseResult<T>>)
    | undefined

  function revisionAfter(revision: number, change?: UiFieldDraftChange) {
    revision++
    return {
      revision,
      change:
        change === undefined
          ? undefined
          : Object.freeze({
              revision,
              ...(change.origin === undefined ? {} : { origin: change.origin }),
              ...(change.parts?.length
                ? { parts: Object.freeze([...change.parts]) }
                : {}),
            }),
    }
  }
  function advance(change?: UiFieldDraftChange) {
    const revision = revisionAfter(state.revision, change)
    publication.update((value) => ({
      ...value,
      ...invalidated,
      ...revision,
      issue: change ? null : value.issue,
      batch: undefined,
    }))
  }
  function invalidate() {
    publication.update((value) => ({ ...value, ...invalidated }))
  }
  async function check(
    parsed: UiParseResult<T>,
    current = () => true,
  ): Promise<UiParseResult<T>> {
    if (!parsed.ok) return parsed
    for (const rule of rules) {
      if (!current()) return parsed
      const value = copy(parsed.value)
      if (!current()) return parsed
      const issue = await rule(value)
      if (issue) return { ok: false, issue }
    }
    for (const check of [...checks]) {
      if (!current()) return parsed
      const issue = await check()
      if (issue) return { ok: false, issue }
    }
    return parsed
  }
  async function read(): Promise<UiParseResult<T>> {
    return check(await codec.parse(copy(state.input)))
  }
  function prepareValue(
    format: () => D,
    kind: ValueKind,
    acceptBaseline = kind === 'accept',
  ): PreparedFieldValue {
    const previous = record()
    const owner = publication.owner
    const lease = publication.lease
    const current = () =>
      record().revision === previous.revision &&
      record().input === previous.input &&
      publication.owner === owner &&
      publication.lease === lease
    const input = copy(format())
    const baseline = acceptBaseline ? copy(input) : previous.baseline
    const coordinator = prepareParticipant
    const stagedInput = coordinator && current() ? copy(input) : undefined
    const participant = current()
      ? coordinator?.(stagedInput as D, kind, current)
      : undefined
    let published = false
    return {
      isCurrent: () =>
        current() &&
        prepareParticipant === coordinator &&
        (participant?.isCurrent() ?? true),
      stage(records, batch) {
        const value = record()
        publication.stage(records, {
          ...value,
          ...invalidated,
          ...revisionAfter(value.revision),
          baseline,
          input,
          issue: null,
          checked: kind === 'reset' ? false : value.checked,
          batch,
          valueWrite: batch,
        })
        participant?.stage(records, batch)
      },
      notify(batch) {
        published = true
        const listeners = [...valueListeners]
        runEditingEffects([
          () => participant?.notify(batch),
          ...listeners.map((listener) => () => {
            if (
              record().batch === batch &&
              publication.lease === lease &&
              publication.owner === owner &&
              valueListeners.has(listener)
            )
              listener(kind)
          }),
        ])
      },
      discard() {
        if (!published) participant?.discard()
      },
    }
  }
  const prepareAccept = (value: T) =>
    prepareValue(() => codec.format(value), 'accept')
  const prepareReset = () => prepareValue(() => record().baseline, 'reset')
  const prepareSet = (input: D) => prepareValue(() => input, 'set')

  function commitValue(plan: PreparedFieldValue, batch = {}) {
    try {
      return publishFieldValues(
        publication,
        [plan],
        undefined,
        undefined,
        batch,
      )
    } finally {
      plan.discard()
    }
  }
  function setDraft(input: D, available = () => true) {
    if (state.effectiveDisabled) return
    const plan = prepareSet(input)
    const batch = {}
    const lease = publication.lease
    const owner = publication.owner
    try {
      if (state.effectiveDisabled || !available() || state.effectiveDisabled)
        return
      if (!publishFieldValues(publication, [plan], undefined, undefined, batch))
        return
    } finally {
      plan.discard()
    }
    const isCurrent = () =>
      record().batch === batch &&
      publication.lease === lease &&
      publication.owner === owner
    return {
      isCurrent,
      pending: isCurrent() ? refreshDraft(batch) : Promise.resolve(),
    }
  }
  async function refreshDraft(batch: object) {
    if (record().batch === batch && state.checked && revalidateOn === 'change')
      await run(false)
  }

  function run(
    normalize: boolean,
    authority?: FieldValidationAuthority,
  ): Promise<FieldSnapshot | undefined> {
    const previous = record()
    if (authority && !authority.isCurrent()) return Promise.resolve(undefined)
    const active = previous.pass
    // A borrower may join independently started work. Its own retirement
    // must leave that pass available to the field's independent callers.
    if (
      active?.normalize === normalize &&
      active.isCurrent() &&
      (!authority || !active.parent || active.parent === authority)
    )
      return active.promise
    const input = copy(previous.input)
    if (record() !== previous || (authority && !authority.isCurrent()))
      return Promise.resolve(undefined)
    let revision = previous.revision
    const current = () =>
      record().validation === pass &&
      record().revision === revision &&
      (authority?.isCurrent() ?? true)
    const owns = () => current() && record().pass === pass
    const operation = async (): Promise<FieldSnapshot | undefined> => {
      try {
        if (!owns()) return
        const parsed = await (validationParser
          ? validationParser(input, pass)
          : codec.parse(input))
        if (!owns()) return
        if (normalize && parsed.ok) {
          const formatted = copy(codec.format(parsed.value))
          if (!owns()) return
          if (!equal(state.input, formatted)) {
            if (!owns()) return
            const next = revisionAfter(revision)
            revision = next.revision
            publication.update((value) => ({
              ...value,
              ...next,
              input: formatted,
              batch: undefined,
            }))
          }
        }
        if (!owns()) return
        const result = await check(parsed, owns)
        if (!owns()) return
        publication.update((value) => ({
          ...value,
          valid: result.ok,
          issue: result.ok ? null : result.issue,
          validating: false,
          pass: undefined,
        }))
        if (normalize && current()) await notifyValidated(current)
        return { result, isCurrent: current }
      } catch (error) {
        if (!current()) return
        publication.update((value) => ({
          ...value,
          ...invalidated,
          checked: false,
        }))
        throw error
      }
    }
    // Schedule dispatch only after observers can join or retire the claimed pass.
    let publicationFailed = false
    let publicationError: unknown
    const pass: Pass = {
      normalize,
      parent: authority,
      owner: authority?.owner ?? publication,
      isCurrent: current,
      promise: Promise.resolve().then(() => {
        if (!publicationFailed) return operation()
        if (!owns()) return
        publication.update((value) => ({
          ...value,
          ...invalidated,
          checked: false,
        }))
        throw publicationError
      }),
    }
    try {
      publication.update((value) => ({
        ...value,
        pass,
        validation: pass,
        valid: false,
        validating: true,
        checked: true,
        issue: null,
      }))
    } catch (error) {
      publicationFailed = true
      publicationError = error
    }
    return pass.promise
  }
  const control: UiFieldControl<T, D> = {
    state,
    dirty: computed(() => {
      void state.revision
      return (
        !inputEquals(state.input, record().baseline) ||
        [...draftTrackers].some((isDirty) => isDirty())
      )
    }),
    read,
    async validate() {
      const snapshot = await run(true)
      return Boolean(snapshot?.isCurrent() && snapshot.result.ok)
    },
    async set(input) {
      await setDraft(input)?.pending
    },
    notifyDraftChanged(change = {}) {
      advance(change)
    },
    reset() {
      commitValue(prepareReset())
    },
    accept(value) {
      commitValue(prepareAccept(value))
    },
    addCheck(check) {
      checks.add(check)
      advance()
      return () => {
        checks.delete(check)
        advance()
      }
    },
    trackDraft(isDirty) {
      draftTrackers.add(isDirty)
      advance()
      return () => {
        draftTrackers.delete(isDirty)
        advance()
      }
    },
  }
  validationSessions.set(control, {
    codec,
    publication,
    onValidated(listener) {
      validationListeners.add(listener)
      return () => {
        validationListeners.delete(listener)
      }
    },
    notifyValidated,
    onValueChange(listener) {
      valueListeners.add(listener)
      return () => {
        valueListeners.delete(listener)
      }
    },
    async inspect(input, current = () => true) {
      const draft = copy(input as D)
      if (!current()) return { ok: false, issue: '' }
      const parsed = await codec.parse(draft)
      if (!parsed.ok) return parsed
      for (const rule of rules) {
        if (!current()) return parsed
        const value = copy(parsed.value)
        if (!current()) return parsed
        const issue = await rule(value)
        if (issue) return { ok: false, issue }
      }
      return parsed
    },
    validate: (authority) => run(true, authority),
    validateDraft: (authority) => run(false, authority),
    prepareAccept: (value) => prepareAccept(value as T),
    prepareReset,
    prepareRestore: (value) =>
      prepareValue(() => codec.format(value as T), 'reset', true),
    prepareDraft: (value) =>
      prepareValue(() => codec.format(value as T), 'set'),
    prepareSet: (input) => prepareSet(input as D),
    setDraft: (input, available) => setDraft(input as D, available),
    stageIssue(records, issue) {
      publication.stage(records, {
        ...record(),
        ...invalidated,
        checked: true,
        issue,
      })
    },
    stageValidationRetirement(records, owner) {
      const value = record()
      if (value.validation?.owner === owner)
        publication.stage(records, { ...value, ...invalidated })
    },
    stageDraftChange(records, change) {
      const value = record()
      publication.stage(records, {
        ...value,
        ...invalidated,
        ...revisionAfter(value.revision, change),
        issue: null,
        batch: undefined,
      })
    },
    refreshDraft,
    coordinateValues(prepare) {
      if (prepareParticipant)
        throw new Error('A field already has a value coordinator.')
      const participant = prepare as (
        input: D,
        kind: ValueKind,
        current: () => boolean,
      ) => FieldValueParticipant
      prepareParticipant = participant
      return () => {
        if (prepareParticipant === participant) prepareParticipant = undefined
      }
    },
    useValidationParser(parser) {
      if (validationParser)
        throw new Error('A field already has a composite validation parser.')
      const parse = parser as (
        input: D,
        authority: FieldValidationAuthority,
      ) => Promise<UiParseResult<T>>
      validationParser = parse
      advance()
      return () => {
        if (validationParser !== parse) return
        validationParser = undefined
        advance()
      }
    },
    invalidate,
    lock() {
      const token = Symbol('field operation')
      locks.add(token)
      return () => {
        locks.delete(token)
      }
    },
  })
  return control
}
