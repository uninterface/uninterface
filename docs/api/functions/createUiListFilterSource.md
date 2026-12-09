# createUiListFilterSource

Adapts a list's existing query owner to a collection filter source.

## API

### Import

```ts
import { createUiListFilterSource } from '@uninterface/uninterface'
```

### Declaration

```ts
import type {
  UiCollectionFilterSource,
  UiListBinding,
} from '@uninterface/uninterface'

export declare function createUiListFilterSource<T, F, S extends string>(
  binding: UiListBinding<T, F, S>,
): UiCollectionFilterSource<F>
```

### Type parameters

| Type parameter | Meaning |
| --- | --- |
| `T` | Business item type of the list. |
| `F` | Filter data exposed by the source. |
| `S` | Allowed sort key type of the list. |

### Parameters

| Parameter | Type | Meaning |
| --- | --- | --- |
| `binding` | [`UiListBinding`](../types/UiListBinding.md)`<T, F, S>` | Existing list binding that owns the query and receives updates. |

### Returns

| Return value | Meaning |
| --- | --- |
| [`UiCollectionFilterSource`](../types/UiCollectionFilterSource.md)`<F>` | A filter source that reads and updates the list's requested filters without taking ownership of the list. |

read returns state.query.filters. update invokes a synchronous transformation against current filters, skips identity-preserving updates and dispatches through binding.setQuery. Returns synchronous query acceptance, not remote read success. Source failure/loading/retry remain in the existing list state. Query changes retain ordinary pagination-reset and read supersession semantics. Disabled/disposed list bindings reject updates. The source does not own or dispose the list and performs no mounting reads.

## Observable verification

Verify acceptance before delayed replies, failed reads retaining requested criteria, latest-query merges, no-op suppression and disabled/disposed guards.

See [reusable collection filters](../../guides/collection-filters.md) for ownership, examples and acceptance.
