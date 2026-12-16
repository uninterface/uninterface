# createUiListControl

Creates an explicitly owned collection session.

## API

### Import

```ts
import { createUiListControl } from '@uninterface/uninterface'
```

### Declaration

```ts
import type { UiListControl, UiListOptions } from '@uninterface/uninterface'

export declare function createUiListControl<
  T,
  F = Record<string, unknown>,
  S extends string = string,
>(options: UiListOptions<T, F, S>): UiListControl<T, F, S>
```

### Type parameters

| Type parameter | Meaning |
| --- | --- |
| `T` | Business item type. |
| `F` | Filter data shape. Defaults to `Record<string, unknown>`. |
| `S` | Allowed sort key type. Defaults to `string`. |

### Parameters

| Parameter | Type | Meaning |
| --- | --- | --- |
| `options` | [`UiListOptions`](../types/UiListOptions.md)`<T, F, S>` | Item identity, initial query and source, with optional sorting, pagination, selection, restrictions and operations. |

### Returns

| Return value | Meaning |
| --- | --- |
| [`UiListControl`](../types/UiListControl.md)`<T, F, S>` | A list session with reactive observations and stable bindings. The owner starts reads and disposes the control. |

See [`UiListOptions`](../types/UiListOptions.md) for the required options and their defaults.

## Usage

This setup excerpt creates a list over one in-memory record, loads it on mount and disposes it
with the owner. See the [record browser](../../examples/README.md#browse-records-as-a-table-or-cards)
for the table and card views.

```ts
import { onMounted, onScopeDispose } from 'vue'
import { createUiListControl } from '@uninterface/uninterface'

const orders = createUiListControl({
  itemKey: (item: { id: string }) => item.id,
  query: { filters: {}, sort: [] },
  source: () => ({ items: [{ id: 'order-1' }], complete: true }),
})
onMounted(() => void orders.refresh())
onScopeDispose(() => orders.dispose())
```

## Ownership and implementation

By default the owner calls `refresh()` and `dispose()` explicitly. An optional [lifetime policy](../types/UiListOptions.md#lifetime-policies) can start a read during construction and coordinate cleanup. The returned factory-created object has immutable reactive observations and stable list/paginator bindings. Borrowing does not start, reset or end a session. No backend, DOM, toolkit store or process-wide collection state is created.

Invalid configuration throws before a source call. Source failures and result-contract errors are captured in read state. A directly returned source result is accepted synchronously within the call; promised results retain pending state until settlement. The public operation still returns a Promise<boolean>. Do not introduce an asynchronous loading frame for a synchronous projection refresh. Invalid owner requests throw/reject, while unavailable or superseded operations return `false`. Mutation failures belong to item contexts. The [control interface](../types/UiListControl.md) specifies each operation; the [list guide](../../guides/lists.md) explains ownership, reconciliation and supported examples.

Implementation responsibility: guard requests and item operations synchronously, retain accepted identity/query metadata, prevent obsolete publication, and expose source-supported navigation without invented counts. Verify independent sessions, synchronous/asynchronous source parity, retained failures, immutable query snapshots and idempotent disposal. Parent-form integration uses a separate [list-value control](createUiListValueControl.md). Consult the selected backend’s view capabilities and native table SSR/hydration limitations.

The returned control also exposes reactive `hasColumnSort` and `hasColumnFilter` observations for coordinating header controls with a separate business section. See [`UiListControl`](../types/UiListControl.md) and [column filtering](../../guides/column-filtering.md) for aggregation, SSR and lifecycle semantics.
