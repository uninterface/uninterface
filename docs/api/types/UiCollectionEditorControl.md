# UiCollectionEditorControl

`UiCollectionEditorControl<T, E extends UiListValueEditor<T>, F = Record<string, unknown>, S extends string = string>` is a factory-created object

## API

### Import

```ts
import type { UiCollectionEditorControl } from '@uninterface/uninterface'
```

### Declaration

```ts
import type {
  UiButtonBinding,
  UiCollectionEditorRow,
  UiCollectionSummarySource,
  UiListBinding,
  UiListControl,
  UiListKey,
  UiListValueControl,
  UiListValueEditor,
} from '@uninterface/uninterface'

export interface UiCollectionEditorControl<
  T,
  E extends UiListValueEditor<T>,
  F = Record<string, unknown>,
  S extends string = string,
> {
  readonly value: UiListValueControl<T, E>
  readonly list: Pick<
    UiListControl<T, F, S>,
    | 'state'
    | 'bindings'
    | 'pagination'
    | 'hasColumnSort'
    | 'hasColumnFilter'
    | 'setQuery'
    | 'refresh'
    | 'retry'
  >
  readonly bindings: {
    readonly list: UiListBinding<T, F, S>
    readonly addButton: UiButtonBinding | undefined
  }
  readonly state: {
    readonly pending: boolean
    readonly adding: boolean
    readonly error: unknown | null
    readonly disposed: boolean
  }
  readonly summarySource: UiCollectionSummarySource<T>
  row(key: UiListKey): UiCollectionEditorRow<T, E>
  add(): Promise<boolean>
  remove(key: UiListKey): Promise<boolean>
  dispose(): void
}
```

### Type parameters

| Type parameter | Meaning |
| --- | --- |
| `T` | Business record represented by the collection. |
| `E` | Editor or editor binding used by the composition. Constrained to [`UiListValueEditor`](UiListValueEditor.md)`<T>`. |
| `F` | Business filter payload carried by the collection query. Defaults to `Record<string, unknown>`. |
| `S` | Source sort-key vocabulary. Constrained to `string`. Defaults to `string`. |

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `value` | [`UiListValueControl`](UiListValueControl.md)`<T, E>` | Read-only. Borrowed [`UiListValueControl`](UiListValueControl.md); contributes its existing `field` to the parent form |
| `bindings.list` | [`UiListBinding`](UiListBinding.md)`<T, F, S>` | Stable [`UiListBinding`](UiListBinding.md) for the local projection, including editor-owned row removal bindings |
| `bindings.addButton` | [`UiButtonBinding`](UiButtonBinding.md) `\| undefined` | Ordinary [`UiButtonBinding`](UiButtonBinding.md) when createItem is supplied; otherwise undefined |
| `list` | `Pick<`[`UiListControl`](UiListControl.md)`<T, F, S>, 'state' \| 'bindings' \| 'pagination' \| 'hasColumnSort' \| 'hasColumnFilter' \| 'setQuery' \| 'refresh' \| 'retry'>` | Read-only. Owned projection's state, same bindings, pagination, column-support observations, setQuery, refresh and retry; no second membership editing API or disposer |
| `row` | `(key:` [`UiListKey`](UiListKey.md)`) =>` [`UiCollectionEditorRow`](UiCollectionEditorRow.md)`<T, E>` | Stable [`UiCollectionEditorRow`](UiCollectionEditorRow.md) for a current editor identity, with safe undefined editor/item for stale rendered rows |
| `state.pending` | `boolean` | An editing action is in progress / that action is Add |
| `state.adding` | `boolean` | An editing action is in progress / that action is Add |
| `state.error` | `unknown \| null` | Last editing-action error, or null; do not expose exception text as public feedback |
| `state.disposed` | `boolean` | Controller or borrowed value has ended |
| `summarySource` | [`UiCollectionSummarySource`](UiCollectionSummarySource.md)`<T>` | Read-only. Full-membership all/complete summary metadata, with stale status for unprojected/pending/invalid rows |
| `add` | `() => Promise<boolean>` | Immediate draft membership operations, returning Promise<boolean> |
| `dispose` | `() => void` | Idempotently ends coordination/projection, without disposing the borrowed value |
| `bindings` | `{ readonly list:` [`UiListBinding`](UiListBinding.md)`<T, F, S>; readonly addButton:` [`UiButtonBinding`](UiButtonBinding.md) `\| undefined; }` | Read-only. View bindings for the projected list and, when configured, the add action. |
| `state` | `{ readonly pending: boolean; readonly adding: boolean; readonly error: unknown \| null; readonly disposed: boolean; }` | Read-only. Reactive coordination state for pending operations, addition, failures and disposal. |
| `remove` | `(key:` [`UiListKey`](UiListKey.md)`) => Promise<boolean>` | Request removal of the draft row identified by its stable key. |

## Usage

Actions recheck current restrictions before mutation. Only one editing action runs at a time. Disabled, duplicate, obsolete or missing-row requests return false. Construction errors are recorded and return false without changing accepted membership. An old Remove binding cannot remove a later editor reusing the same key. Query changes do not dispose hidden editors. Source-read errors remain in list.state.error; action errors remain separate. A reveal/focus failure after insertion records error but retains the successful insertion result, so a caller does not retry creation accidentally. No operation persists a row.

Projection updates are synchronous local reads scheduled from the value's revision; locked parent operations defer them until restrictions clear. No application refresh watchers are needed. Projection changes never validate or rewrite raw drafts; Save must use the parent form's validated model. The summary supplies metadata/iteration, not business totals or currency formatting.

If a synchronous observer throws when `state.disposed` changes, the editor still
ends its list projection and releases pending focus work. The borrowed value
remains usable. Vue may log the error or send it to the application's
`app.config.errorHandler`. If the error escapes Vue, direct disposal propagates
it to the caller after cleanup. During [lifetime disposal](../../contracts/lifetime.md#failures-and-control-policies),
the owner reports errors that escape Vue in the `dispose` phase.

Use [useUiCollectionEditor](../functions/useUiCollectionEditor.md) for view-local focus integration. The business owner creates/disposes the controller, parent form and value; borrowing views retain no ownership over these lifetimes. Verify action locks, canonical parent save/reset, raw-input/caret retention, stale-key safety and disposal during pending work. [Guide](../../guides/collection-editors.md).
