# UiListState

Read-only reactive observations for a collection session  as `UiListState<T, F, S>`.

## API

### Import

```ts
import type { UiListState } from '@uninterface/uninterface'
```

### Declaration

```ts
import type {
  UiListKey,
  UiListLoadErrorContext,
  UiListQuery,
  UiListResult,
} from '@uninterface/uninterface'

export interface UiListState<
  T,
  F = Record<string, unknown>,
  S extends string = string,
> {
  readonly query: UiListQuery<F, S>
  readonly result?: UiListResult<T> & {
    readonly query: UiListQuery<F, S>
  }
  readonly activity: 'idle' | 'loading' | 'refreshing' | 'appending'
  readonly failedRead?: UiListLoadErrorContext<F, S>['placement']
  readonly error: Error | null
  readonly stale: boolean
  readonly disposed: boolean
  readonly currentKey?: UiListKey
  readonly selectedKeys: readonly UiListKey[]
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
| `query` | [`UiListQuery`](UiListQuery.md)`<F, S>` | Read-only. Latest requested intent |
| `result` | [`UiListResult`](UiListResult.md)`<T> & { readonly query:` [`UiListQuery`](UiListQuery.md)`<F, S>; }` | Optional. Read-only. Accepted [`UiListResult`](UiListResult.md)`<T>` plus its `query`; absent before first success |
| `activity` | `'idle' \| 'loading' \| 'refreshing' \| 'appending'` | Read-only. `'idle'`, `'loading'`, `'refreshing'` or `'appending'` |
| `error` | `Error \| null` | Read-only. Current read/result-validation failure; item-operation errors are separate |
| `failedRead` | [`UiListLoadErrorContext`](UiListLoadErrorContext.md)`<F, S>['placement']` | Optional. Read-only. Current failure's read mode. A new read or confirmed change clears it. Cancelling an append retry restores `'append'` and the original error. Append-capable producers should supply this field. |
| `stale` | `boolean` | Read-only. Explicit reconciliation needed after failure/unknown mutation or an interrupted different query |
| `disposed` | `boolean` | Read-only. Owner has ended the session |
| `currentKey` | [`UiListKey`](UiListKey.md) | Optional. Read-only. Confirmed current item, possibly outside the accepted result |
| `selectedKeys` | `readonly` [`UiListKey`](UiListKey.md)`[]` | Read-only. Retained key selection, independent of currently loaded membership |

## Usage

Initial state is idle with no result and no error. With an [activation policy](UiListOptions.md#lifetime-policies) a read can already be running or complete when the factory returns. Loading distinguishes first read from refresh/append over retained results. During pending requests, use `activity` and the separate query snapshots to identify retained content; `stale` is not a general query-equality test. Read success clears stale/error. An ordinary confirmed known change does not erase an already stale state; refresh reconciles it.

State properties, result arrays, query snapshots and selection arrays are not writable authoring APIs. Original item objects remain business-owned. Backends derive visible state from these observations and own localized status markup/announcement policy. Verify empty success versus failure, retained accepted-query identity, and independent source/item errors. See [list sessions](../../guides/lists.md).
