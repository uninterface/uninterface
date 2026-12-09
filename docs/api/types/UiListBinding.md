# UiListBinding

`UiListBinding<T, F, S>` is the producer-independent collection target intended for both list and table views.  Views borrow the same session; native presentation support is declared by the selected backend.

## API

### Import

```ts
import type { UiListBinding } from '@uninterface/uninterface'
```

### Declaration

```ts
import type {
  UiListItemContext,
  UiListKey,
  UiListLoadErrorContext,
  UiListQuery,
  UiListSorting,
  UiListState,
  UiLoadErrorHandler,
} from '@uninterface/uninterface'

export interface UiListBinding<
  T,
  F = Record<string, unknown>,
  S extends string = string,
> {
  readonly target: 'list'
  readonly sorting: UiListSorting<S>
  readonly continuation: 'none' | 'accumulate'
  readonly generation: number
  readonly state: UiListState<T, F, S>
  readonly items: readonly T[]
  readonly selection: 'none' | 'single' | 'multiple'
  readonly disabled: boolean
  readonly canLoadMore: boolean
  readonly hasMore: boolean
  readonly canRetry: boolean
  onLoadError(
    handler: UiLoadErrorHandler<UiListLoadErrorContext<F, S>>,
  ): () => void
  itemKey(item: T): UiListKey
  context(key: UiListKey): UiListItemContext<T>
  setQuery(
    query: Partial<Pick<UiListQuery<F, S>, 'filters' | 'sort'>>,
  ): Promise<boolean>
  selectPage(selected: boolean): void
  retry(): Promise<boolean>
  loadMore(): Promise<boolean>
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
| `target` | `'list'` | Read-only. Literal `'list'` |
| `continuation` | `'none' \| 'accumulate'` | Read-only. `'none'` or `'accumulate'`, available before initial loading |
| `generation` | `number` | Read-only. Replacement-read generation; appends retain it, refresh/query restart advance it |
| `state` | [`UiListState`](UiListState.md)`<T, F, S>` | Reactive requested query, accepted result and activity. |
| `items` | `readonly T[]` | Read-only. Accepted read-only item array, empty before a result |
| `selection` | `'none' \| 'single' \| 'multiple'` | Read-only. `'none' \| 'single' \| 'multiple'` |
| `disabled` | `boolean` | Read-only. Session availability restriction, including disposal |
| `itemKey` | `(item: T) =>` [`UiListKey`](UiListKey.md) | Stable [`UiListKey`](UiListKey.md) |
| `context` | `(key:` [`UiListKey`](UiListKey.md)`) =>` [`UiListItemContext`](UiListItemContext.md)`<T>` | Live [`UiListItemContext`](UiListItemContext.md); does not create an editor |
| `setQuery` | `(query: Partial<Pick<`[`UiListQuery`](UiListQuery.md)`<F, S>, "filters" \| "sort">>) => Promise<boolean>` | Shared atomic query request; returns `Promise<boolean>` |
| `selectPage` | `(selected: boolean) => void` | Multiple selection over eligible accepted keys only |
| `hasMore` | `boolean` | Read-only. Whether an accumulated result has another continuation. |
| `canLoadMore` | `boolean` | Read-only. Whether an accumulated continuation can currently be requested. |
| `loadMore` | `() => Promise<boolean>` | `Promise<boolean>`; accumulated next chunk only, never an initial load or automatic failure retry |
| `canRetry` | `boolean` | Read-only. Whether the current read failure can be retried. |
| `onLoadError` | `(handler:` [`UiLoadErrorHandler`](UiLoadErrorHandler.md)`<`[`UiListLoadErrorContext`](UiListLoadErrorContext.md)`<F, S>>) => () => void` | Subscribe to current failed reads |
| `sorting` | [`UiListSorting`](UiListSorting.md)`<S>` | Read-only. Source sorting capabilities validated by the collection control. |
| `retry` | `() => Promise<boolean>` | Retry the current list read failure. |

## Usage

No `dispose` or mount-load operation is exposed. Views must not infer another source call from mounting, copy the result into another authoritative store or process it again. A custom producer must implement the same ownership, immutability, failure and synchronous duplicate-guard guarantees; structural typing does not establish its conformance.

After disposal, retained item observations remain readable and request methods become inert. The control's item contexts may be read for a stale view's final render. Verify two borrowers share identical updates, binding identity stays stable, and repeated continuation requests produce one call. See [the guide](../../guides/lists.md).

Supply `state.failedRead` when a read fails so views can place recovery correctly even when mounted after that failure. When omitted, views distinguish initial/replacement using accepted-result presence; append-specific presentation needs explicit metadata. See [read failure guidance](../../guides/lists.md#read-failures-and-recovery).

To support a current item, expose the confirmed key in `state.currentKey`
and its keyed projection in each item's `context.current`. Expose
observations reactively. UiList keeps one context for each mounted row and
forwards reads and requests to the binding's latest context for that key.

`sorting: UiListSorting<S>` exposes the immutable source capability, including when no keys are allowed. Views offer only declared keys and obey single/multiple cardinality. Custom producers must enforce it in setQuery as well. See [source capability](UiListSorting.md).

## Load failures

See [list source failure handling](../../guides/lists.md#read-failures-and-recovery) and [`UiListLoadErrorContext`](UiListLoadErrorContext.md).