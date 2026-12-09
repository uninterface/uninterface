# UiListControl

`UiListControl<T, F, S>` is the object returned by [createUiListControl](../functions/createUiListControl.md), not a class.

## API

### Import

```ts
import type { UiListControl } from '@uninterface/uninterface'
```

### Declaration

```ts
import type {
  UiListBinding,
  UiListChange,
  UiListKey,
  UiListLoadErrorContext,
  UiListQuery,
  UiListState,
  UiLoadErrorHandler,
  UiPaginatorBinding,
} from '@uninterface/uninterface'

export interface UiListControl<
  T,
  F = Record<string, unknown>,
  S extends string = string,
> {
  readonly hasColumnSort: boolean
  readonly hasColumnFilter: boolean
  readonly state: UiListState<T, F, S>
  readonly bindings: {
    readonly list: UiListBinding<T, F, S>
    readonly paginator?: UiPaginatorBinding<F, S>
  }
  readonly pagination?: UiPaginatorBinding<F, S>
  onLoadError(
    handler: UiLoadErrorHandler<UiListLoadErrorContext<F, S>>,
  ): () => void
  refresh(): Promise<boolean>
  retry(): Promise<boolean>
  setQuery(
    query: Partial<Pick<UiListQuery<F, S>, 'filters' | 'sort'>>,
  ): Promise<boolean>
  setCurrent(key: UiListKey | undefined): void
  select(key: UiListKey, selected: boolean): boolean
  clearSelection(): void
  applyConfirmed(change: UiListChange<T>): void
  create(item: T): Promise<boolean>
  update(key: UiListKey, item: T): Promise<boolean>
  remove(key: UiListKey): Promise<boolean>
  dispose(): void
}
```

### Type parameters

| Type parameter | Meaning |
| --- | --- |
| `T` | Business record represented by the collection. |
| `F` | Business filter payload carried by the collection query. Defaults to `Record<string, unknown>`. |
| `S` | Source sort-key vocabulary. Constrained to `string`. Defaults to `string`. |

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `hasColumnSort` | `boolean` | Read-only. A mounted, active table borrowing this control offers a declared, backend-supported column sort control. |
| `hasColumnFilter` | `boolean` | Read-only. A mounted, active table borrowing this control offers a declared, backend-supported column filter control. |
| `state` | [`UiListState`](UiListState.md)`<T, F, S>` | Read-only reactive [`UiListState`](UiListState.md) |
| `bindings.list` | [`UiListBinding`](UiListBinding.md)`<T, F, S>` | Stable binding for the collection view. |
| `bindings.paginator` | [`UiPaginatorBinding`](UiPaginatorBinding.md)`<F, S>` | Optional. Same paginator as `pagination`. |
| `pagination` | [`UiPaginatorBinding`](UiPaginatorBinding.md)`<F, S>` | Optional. Read-only. Paginator binding for a paginated session, when configured. |
| `refresh` | `() => Promise<boolean>` | Load the requested window; accumulation restarts at the initial cursor |
| `retry` | `() => Promise<boolean>` | Retry the last failed read, including its append/replace intent; false without one or while unavailable |
| `onLoadError` | `(handler:` [`UiLoadErrorHandler`](UiLoadErrorHandler.md)`<`[`UiListLoadErrorContext`](UiListLoadErrorContext.md)`<F, S>>) => () => void` | Subscribe to current failed reads |
| `setQuery` | `(query: Partial<Pick<`[`UiListQuery`](UiListQuery.md)`<F, S>, "filters" \| "sort">>) => Promise<boolean>` | Replace supplied query parts, restart position and issue one read |
| `setCurrent` | `(key:` [`UiListKey`](UiListKey.md) `\| undefined) => void` | Publish the confirmed current item by key. Pass undefined to clear it. The key may be outside the accepted result. |
| `select` | `(key:` [`UiListKey`](UiListKey.md)`, selected: boolean) => boolean` | Require enabled selection; new selection requires an eligible accepted item; existing unloaded keys may be deselected |
| `clearSelection` | `() => void` | Clear retained selection unless session-disabled |
| `applyConfirmed` | `(change:` [`UiListChange`](UiListChange.md)`<T>) => void` | Incorporate [`UiListChange`](UiListChange.md), invalidate earlier reads; never save or auto-refetch |
| `create` | `(item: T) => Promise<boolean>` | `Promise<boolean>`; invoke configured business operation under per-key guards and reconcile its result |
| `dispose` | `() => void` | Idempotently reject late publication, disable bindings and release transient bookkeeping; retain the accepted display |
| `bindings` | `{ readonly list:` [`UiListBinding`](UiListBinding.md)`<T, F, S>; readonly paginator?:` [`UiPaginatorBinding`](UiPaginatorBinding.md)`<F, S>; }` | Read-only. View bindings for the collection and its item interactions. |
| `update` | `(key:` [`UiListKey`](UiListKey.md)`, item: T) => Promise<boolean>` | Run the configured update operation for a keyed item and reconcile its confirmed result. |
| `remove` | `(key:` [`UiListKey`](UiListKey.md)`) => Promise<boolean>` | Run the configured remove operation for a keyed item and reconcile its confirmed result. |

## Usage

Reads resolve true only when accepted; mutations resolve true after their confirmed result is incorporated. Source/mutation failure, supersession, disposal during a request, restrictions and duplicate pending actions resolve false. Invalid configuration/query/unsupported owner operations throw or reject. An update must return an upsert with the requested key; removal must confirm the requested key. Create may return a canonical new identity. Temporary child-editor identity reconciliation remains outside this control.

Read transitions publish the requested query, read status and request ownership together. Accepted results and cursor continuation state are published coherently, including when an abort listener or synchronous Vue observer starts another read. A synchronous local source can publish its result in the initiating turn.

Item actions own a pending slot per key, independently of reads. After pending publication, the control checks session availability and uses the latest accepted item to check item eligibility. If the owner was disposed, the item was removed, permission was revoked, or the accepted result changes during the check, the operation is skipped and the action releases its slot. Placement and counts returned by a write apply to the accepted query at dispatch. A different query receives unknown reconciliation.

If Vue propagates an exception from a synchronous pending observer to the control, the action releases the key and rejects before invoking the operation. Vue's default production behavior can handle the exception internally. In that case the action proceeds if its normal eligibility and ownership checks pass. Use an eligibility callback to refuse a business operation. [Vue production error handling](https://vuejs.org/api/application.html#app-config-throwunhandlederrorinproduction)

Successful writes publish the reconciled result and release pending together. On an operation failure the item context publishes its error with pending cleared, so a synchronous observer can retry immediately.

Owner operations after disposal throw/reject. Binding read retries/query requests/continuations and button activation become inert; paginator owner-like absolute operations reject after disposal. Disposal does not undo persistence already dispatched. `applyConfirmed` is an owner notification, so it may incorporate an already saved result while user interaction is disabled.

The owner supplies cleanup and business operations. Views do not call `dispose`, mutate state or reproduce request logic. Verify that confirmed replacements survive old reads, failed operations preserve records, removed selection clears, and changing a borrowed view has no lifecycle effect. See [list sessions](../../guides/lists.md).

Set the current key after the reader or navigation owner confirms an item.
Sorting, filtering, paging, refresh and checkbox selection retain it.
A confirmed removal of that key clears it. Setting it does not load data
or invoke the item action.

These are presentation observations, not query-active flags or permissions. They become false for cards/list-only presentations, before client mount, after deactivation/unmount, or after control disposal. A disabled table still has the capabilities. They react to conditional declarations and never fetch data. With multiple views of the same binding, each flag is true when **any** mounted, active table provides that control; they do not select a particular view. CSS-only hiding and insufficient-width fallback are not visibility detection. Unmount/deactivate a view that should cease contributing. Independently owned controls remain isolated.

Use these flags to omit only controls that your business composition knows have header equivalents. Keep cross-column, special and unrepresented filters available. See [column filtering](../../guides/column-filtering.md) for the shared-query pattern and lifecycle limits.

## Load failures

See [list source failure handling](../../guides/lists.md#read-failures-and-recovery) and [`UiListLoadErrorContext`](UiListLoadErrorContext.md).