import { prepareLifetime, type UiLifetimeParticipation } from './participation'
import { computed, effectScope, toRaw, watch } from 'vue'
import {
  createUiFieldControl,
  fieldValidation,
  type PreparedFieldValue,
  type UiFieldControl,
  type FieldValidationAuthority,
} from './field'
import { claimFormFields, isFieldClaimed } from './form-fields'
import {
  EditingState,
  runEditingEffects,
  type EditingRecords,
} from './editing-state'
import { copy, uiDefaultInputEquals } from './value'
import type { UiListKey } from '../bindings/list'
import type { UiParseResult } from './codec'

export interface UiListValueEditor<T> {
  readonly field: UiFieldControl<T, any>
  dispose(): void
}
export type UiListValueOptions<
  T,
  E extends UiListValueEditor<T>,
> = UiLifetimeParticipation<UiListValueControl<NoInfer<T>, NoInfer<E>>> & {
  initialValue: readonly T[]
  itemKey(item: T): UiListKey
  /** Return a fresh, exclusively owned record editor. Do not persist here. */
  createEditor(item: T): E
  /** Refresh typed rows on edits (default), or after explicit child validation. */
  projection?: 'change' | 'validate'
}
export interface UiListValueControl<
  T,
  E extends UiListValueEditor<T> = UiListValueEditor<T>,
> {
  readonly field: UiFieldControl<readonly T[]>
  readonly state: {
    /** Full order using last successfully parsed values, including hidden items. */
    readonly items: readonly T[]
    readonly revision: number
    readonly pending: boolean
    /** At least one raw draft is not represented by its last successful projection. */
    readonly stale: boolean
    readonly invalidKeys: readonly UiListKey[]
    readonly firstInvalidKey: UiListKey | undefined
    readonly disposed: boolean
  }
  editor(key: UiListKey): E
  /** The value owner's identity rule, shared by borrowing projections. */
  itemKey(item: T): UiListKey
  /** Safe lookup for a view finishing a render after membership changed. */
  findEditor(key: UiListKey): E | undefined
  insert(item: T, options?: { before?: UiListKey }): Promise<boolean>
  remove(key: UiListKey): Promise<boolean>
  replace(
    key: UiListKey,
    item: T,
    options?: { discardDraft?: boolean },
  ): Promise<boolean>
  move(key: UiListKey, options?: { before?: UiListKey }): Promise<boolean>
  revealInvalid(
    reveal: (key: UiListKey) => Promise<void>,
    focus: (editor: E, key: UiListKey) => boolean | Promise<boolean>,
  ): Promise<boolean>
  dispose(): void
}

/** Full draft ownership is independent of any filtered/paged presentation. */
export function createUiListValueControl<
  T,
  E extends UiListValueEditor<T> = UiListValueEditor<T>,
>(options: UiListValueOptions<T, E>): UiListValueControl<T, E> {
  const participation = prepareLifetime<UiListValueControl<T, E>>(options)
  type Row = {
    value: T
    revision: number
    pending: boolean
    invalid: boolean
    stale: boolean
  }
  type Entry = {
    editor: E
    row: EditingState<Row>
    stop(): void
    release(): void
    disposed: boolean
  }
  type Membership = {
    entries: ReadonlyMap<UiListKey, Entry>
    revision: number
    disposed: boolean
  }
  const projection = options.projection ?? 'change'
  const effects = effectScope(true)
  let operation: { kind: 'membership' | 'replace'; key?: UiListKey } | undefined
  let revealRevision = 0
  const issue = (
    key: 'listValueChanged' | 'listValueIdentity' | 'listValueInvalid',
  ) => ({ namespace: 'uninterface', key })
  function alive() {
    if (disposed() || participation?.ending)
      throw new Error('List value control has been disposed.')
  }
  function keyOf(item: T): UiListKey {
    const key = options.itemKey(item)
    if (
      (typeof key !== 'string' || !key.length) &&
      (typeof key !== 'number' || !Number.isFinite(key))
    )
      throw new Error(
        'Collection keys must be nonempty strings or finite numbers.',
      )
    return key
  }
  function keysOf(values: readonly T[]) {
    if (!Array.isArray(values))
      throw new Error('Collection value must be an array.')
    const keys = values.map(keyOf)
    if (new Set(keys).size !== keys.length)
      throw new Error('Duplicate collection key.')
    return keys
  }
  keysOf(options.initialValue)
  async function parse(
    snapshot: readonly T[],
    authority?: FieldValidationAuthority,
  ): Promise<UiParseResult<readonly T[]>> {
    const keys = keysOf(snapshot)
    const rows = keys.map((key) => entries().get(key))
    const obsolete: UiParseResult<readonly T[]> = {
      ok: false,
      issue: issue('listValueChanged'),
    }
    if (
      disposed() ||
      rows.some((row) => !row) ||
      (authority && !authority.isCurrent())
    )
      return obsolete
    const revision = field.state.revision
    const current = () =>
      (authority?.isCurrent() ?? true) &&
      !disposed() &&
      revision === field.state.revision
    const results = await Promise.all(
      rows.map(async (row) => {
        if (!current() || row!.disposed) return
        const child = row!.editor.field
        if (authority) return fieldValidation(child).validateDraft(authority)
        const revision = child.state.revision
        const result = await child.read()
        return {
          result,
          isCurrent: () => !row!.disposed && revision === child.state.revision,
        }
      }),
    )
    const resultCurrent = () =>
      current() && results.every((result) => result?.isCurrent())
    if (!resultCurrent()) return obsolete
    const values: T[] = []
    const nextRows: Row[] = []
    let failed = false
    for (const [index, snapshot] of results.entries()) {
      if (!current()) return obsolete
      const result = snapshot!.result
      const old = rows[index]!.row.read()
      if (!result.ok || keyOf(result.value as T) !== keys[index]) {
        failed = true
        nextRows.push({
          ...old,
          revision: old.revision + 1,
          invalid: true,
          stale: true,
          pending: false,
        })
      } else {
        const value = copy(result.value as T)
        values.push(value)
        nextRows.push({
          ...old,
          revision: old.revision + 1,
          value,
          invalid: false,
          stale: false,
          pending: false,
        })
      }
    }
    if (!resultCurrent()) return obsolete
    if (authority)
      membership.publish((records) => {
        nextRows.forEach((row, index) => rows[index]!.row.stage(records, row))
        bump(records)
      })
    return failed
      ? { ok: false, issue: issue('listValueInvalid') }
      : { ok: true, value: values }
  }
  const field = createUiFieldControl<readonly T[]>(
    options.initialValue,
    {
      format: (value) => {
        keysOf(value)
        return copy(value)
      },
      parse: (snapshot) => parse(snapshot),
    },
    [],
    { revalidateOn: projection },
  )
  const fieldSession = fieldValidation(field)
  const membership = new EditingState<Membership>({
    entries: new Map(),
    revision: 0,
    disposed: false,
  })
  membership.attach(fieldSession.publication)
  const entries = () => membership.read().entries
  const disposed = () => membership.read().disposed
  const bump = (records: EditingRecords) => {
    const value = membership.read()
    membership.stage(records, { ...value, revision: value.revision + 1 })
  }
  function publishRow(entry: Entry, row: Row) {
    membership.publish((records) => {
      entry.row.stage(records, row)
      bump(records)
    })
  }
  const stopParser = fieldSession.useValidationParser((input, authority) =>
    parse(input as readonly T[], authority),
  )
  function release(entry: Entry) {
    if (entry.disposed) return
    entry.disposed = true
    runEditingEffects([
      entry.stop,
      () => fieldValidation(entry.editor.field).invalidate(),
      entry.release,
      () => entry.editor.dispose(),
    ])
  }
  async function project(key: UiListKey, entry: Entry) {
    const old = entry.row.read()
    const revision = old.revision + 1
    const draft = entry.editor.field.state.revision
    const current = () =>
      !disposed() &&
      !entry.disposed &&
      entries().get(key) === entry &&
      entry.row.read().revision === revision &&
      entry.editor.field.state.revision === draft
    publishRow(entry, { ...old, revision, pending: true })
    if (!current()) return
    let final = { ...entry.row.read(), pending: false }
    try {
      const result = await fieldValidation(entry.editor.field).inspect(
        entry.editor.field.state.input,
        current,
      )
      if (!current()) return
      const invalid = !result.ok || keyOf(result.value as T) !== key
      final =
        result.ok && !invalid
          ? { ...final, invalid, value: copy(result.value as T), stale: false }
          : { ...final, invalid }
    } catch {
      final.invalid = true
    }
    if (current()) publishRow(entry, final)
  }
  function create(item: T, key: UiListKey): Entry {
    const editor = options.createEditor(copy(item))
    if (toRaw(editor.field) === field || isFieldClaimed(editor.field))
      throw new Error(
        'Child editor must be fresh and exclusively owned; self/duplicate participation is forbidden.',
      )
    const row = new EditingState<Row>({
      value: copy(item),
      revision: 0,
      pending: false,
      invalid: false,
      stale: false,
    })
    const releaseClaim = claimFormFields([[key, editor.field]], field)
    const releaseRow = row.attach(membership)
    const entry: Entry = {
      editor,
      row,
      stop: () => {},
      disposed: false,
      release: () => runEditingEffects([releaseClaim, releaseRow]),
    }
    try {
      alive()
      const child = fieldValidation(editor.field)
      const stopDraft = effects.run(() =>
        watch(
          () => editor.field.state.revision,
          () => {
            const batch = child.publication.read().batch
            if (
              disposed() ||
              entry.disposed ||
              entries().get(key) !== entry ||
              (batch && batch === fieldSession.publication.read().batch)
            )
              return
            const draft = editor.field.state.revision
            field.notifyDraftChanged({
              parts: [String(key)],
              origin: editor.field.state.lastDraftChange?.origin,
            })
            if (
              disposed() ||
              entries().get(key) !== entry ||
              editor.field.state.revision !== draft
            )
              return
            const old = entry.row.read()
            publishRow(entry, {
              ...old,
              revision: old.revision + 1,
              stale: true,
              pending: false,
            })
            if (
              projection === 'change' &&
              editor.field.state.revision === draft
            )
              void project(key, entry)
          },
          { flush: 'sync' },
        ),
      )!
      const stopValidation = child.onValidated(async () => {
        if (disposed() || entry.disposed || entries().get(key) !== entry) return
        // Parent validation already gathers every row in its own pass.
        if (projection === 'validate' && !field.state.validating)
          await project(key, entry)
        if (!disposed() && !entry.disposed) await fieldSession.notifyValidated()
      })
      entry.stop = () => {
        stopDraft()
        stopValidation()
      }
      return entry
    } catch (error) {
      release(entry)
      throw error
    }
  }
  fieldValidation(field).coordinateValues((input, kind, current) => {
    alive()
    // Consume the operation before invoking item keys or editor factories,
    // which can start another membership change.
    const change = kind === 'set' ? operation : undefined
    if (change) operation = undefined
    const values = input as readonly T[]
    const keys = keysOf(values)
    if (kind === 'set' && !change && field.dirty.value)
      throw new Error(
        'Replacing a dirty collection requires explicit operations or a new session.',
      )
    const previous = entries()
    const added: Entry[] = []
    const next = new Map<UiListKey, Entry>()
    const rows = new Map<Entry, T>()
    const plans: PreparedFieldValue[] = []
    const discard = () =>
      runEditingEffects([
        ...plans.map((plan) => plan.discard),
        ...added.map((entry) => () => release(entry)),
      ])
    try {
      for (const [index, item] of values.entries()) {
        if (!current() || disposed()) break
        const key = keys[index]
        const existing = previous.get(key)
        const entry = existing ?? create(item, key)
        if (!existing) added.push(entry)
        next.set(key, entry)
        if (
          kind === 'set' &&
          existing &&
          change &&
          (change.kind !== 'replace' || key !== change.key)
        )
          continue
        rows.set(entry, copy(item))
        if (!existing) continue
        const child = fieldValidation(existing.editor.field)
        plans.push(
          kind === 'reset'
            ? child.prepareRestore(item)
            : kind === 'accept'
              ? child.prepareAccept(item)
              : child.prepareDraft(item),
        )
      }
    } catch (error) {
      discard()
      throw error
    }
    const removed = [...previous]
      .filter(([key]) => !next.has(key))
      .map(([, entry]) => entry)
    let published = false
    return {
      isCurrent: () =>
        !disposed() &&
        entries() === previous &&
        plans.every((plan) => plan.isCurrent()),
      stage(records, batch) {
        for (const plan of plans) plan.stage(records, batch)
        for (const [entry, value] of rows) {
          entry.row.stage(records, {
            value,
            revision: entry.row.read().revision + 1,
            invalid: false,
            stale: false,
            pending: false,
          })
        }
        membership.stage(records, {
          ...membership.read(),
          entries: next,
          revision: membership.read().revision + 1,
        })
      },
      notify(batch) {
        published = true
        runEditingEffects([
          ...plans.map((plan) => () => plan.notify(batch)),
          ...removed.map((entry) => () => release(entry)),
        ])
      },
      discard() {
        if (!published) discard()
      },
    }
  })
  const stopDirty = field.trackDraft(() =>
    [...entries().values()].some((entry) => entry.editor.field.dirty.value),
  )
  try {
    // Initial creation follows the same preparation path as acceptance and reset.
    field.accept(options.initialValue)
    if (projection === 'change')
      entries().forEach((entry, key) => {
        void project(key, entry)
      })
  } catch (error) {
    dispose()
    throw error
  }
  const values = computed(() => {
    return Object.freeze(
      [...entries().values()].map((entry) => copy(entry.row.read().value)),
    )
  })
  const invalidKeys = computed(() => {
    return Object.freeze(
      field.state.input.map(keyOf).filter((key) => {
        const entry = entries().get(key)
        return (
          entry?.row.read().invalid || entry?.editor.field.state.issue != null
        )
      }),
    )
  })
  async function change(
    values: readonly T[],
    kind: 'membership' | 'replace',
    key?: UiListKey,
  ) {
    alive()
    if (field.state.effectiveDisabled) return false
    const previous = operation
    operation = { kind, key }
    let committed: ReturnType<typeof fieldSession.setDraft>
    try {
      committed = fieldSession.setDraft(values)
    } finally {
      operation = previous
    }
    if (!committed) return false
    await committed.pending
    return true
  }
  function current(key: UiListKey) {
    alive()
    const entry = entries().get(key)
    if (!entry) throw new Error(`Unknown collection key: ${String(key)}`)
    return entry
  }
  function before(values: readonly T[], key: UiListKey | undefined) {
    if (key === undefined) return values.length
    const index = values.findIndex((item) => keyOf(item) === key)
    if (index < 0) throw new Error('Unknown insertion target.')
    return index
  }
  function dispose() {
    if (disposed() || participation?.beginDisposal() === false) return
    const previous = membership.read()
    const removed = [...previous.entries.values()]
    revealRevision++
    // Publish the terminal membership once, then release the captured editors
    // even if an observer or another editor's disposer throws.
    runEditingEffects([
      () =>
        membership.update(() => ({
          disposed: true,
          entries: new Map(),
          revision: previous.revision + 1,
        })),
      () => effects.stop(),
      () => {
        fieldSession.lock()
      },
      stopParser,
      stopDirty,
      ...removed.map((entry) => () => release(entry)),
    ])
  }
  const control: UiListValueControl<T, E> = Object.freeze({
    field,
    state: Object.freeze({
      get items() {
        return disposed() ? [] : values.value
      },
      get revision() {
        return membership.read().revision
      },
      get pending() {
        return [...entries().values()].some((entry) => entry.row.read().pending)
      },
      get stale() {
        return (
          !disposed() &&
          [...entries().values()].some((entry) => entry.row.read().stale)
        )
      },
      get invalidKeys() {
        return disposed() ? [] : invalidKeys.value
      },
      get firstInvalidKey() {
        return disposed() ? undefined : invalidKeys.value[0]
      },
      get disposed() {
        return disposed()
      },
    }),
    editor: (key: UiListKey) => current(key).editor,
    itemKey: keyOf,
    findEditor: (key: UiListKey) =>
      disposed() ? undefined : entries().get(key)?.editor,
    async insert(item: T, at?: { before?: UiListKey }) {
      alive()
      const key = keyOf(item)
      if (entries().has(key)) throw new Error('Duplicate collection key.')
      const values = [...field.state.input]
      values.splice(before(values, at?.before), 0, copy(item))
      return change(values, 'membership')
    },
    async remove(key: UiListKey) {
      current(key)
      return change(
        field.state.input.filter((item) => keyOf(item) !== key),
        'membership',
      )
    },
    async replace(
      key: UiListKey,
      item: T,
      settings?: { discardDraft?: boolean },
    ) {
      const entry = current(key)
      if (keyOf(item) !== key)
        throw new Error('Replacement must retain its collection identity.')
      if (entry.editor.field.dirty.value && !settings?.discardDraft)
        throw new Error('Replacing a dirty editor requires discardDraft: true.')
      return change(
        field.state.input.map((value) =>
          keyOf(value) === key ? copy(item) : value,
        ),
        'replace',
        key,
      )
    },
    async move(key: UiListKey, at?: { before?: UiListKey }) {
      current(key)
      if (at?.before === key) return false
      const values = [...field.state.input]
      const index = values.findIndex((item) => keyOf(item) === key)
      const [item] = values.splice(index, 1)
      values.splice(before(values, at?.before), 0, item)
      if (uiDefaultInputEquals(values, field.state.input)) return false
      return change(values, 'membership')
    },
    async revealInvalid(
      reveal: (key: UiListKey) => Promise<void>,
      focus: (editor: E, key: UiListKey) => boolean | Promise<boolean>,
    ) {
      alive()
      const key = invalidKeys.value[0]
      if (key === undefined) return false
      const entry = entries().get(key)!,
        revision = ++revealRevision,
        draft = field.state.revision
      await reveal(key)
      if (
        disposed() ||
        revision !== revealRevision ||
        draft !== field.state.revision ||
        entries().get(key) !== entry ||
        invalidKeys.value[0] !== key
      )
        return false
      return focus(entry.editor, key)
    },
    dispose,
  })
  participation?.connect(control)
  return control
}
