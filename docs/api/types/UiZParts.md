# UiZParts

Ordering declarations for layout-owned allocations.

## API

### Import

```ts
import type { UiZParts } from '@uninterface/uninterface'
```

### Declaration

```ts
import type { UiZPartOrder, UiZPartSelector } from '@uninterface/uninterface'

export type UiZParts =
  | Readonly<Record<string, UiZPartOrder>>
  | readonly {
      part: UiZPartSelector
      order: UiZPartOrder
    }[]
```

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `part` | [`UiZPartSelector`](UiZPartSelector.md) | Identifies the layout allocation to order. |
| `order` | [`UiZPartOrder`](UiZPartOrder.md) | Local stacking declaration applied to that allocation. |

Supply a readonly name/index record of [`UiZPartOrder`](UiZPartOrder.md) values or a readonly array of entries with the following fields. Region names and canonical zero-based indices follow the owning layout contract. Alias normalization precedes duplicate validation.

## Ownership and verification

See the [stacking guide](../../guides/dynamic-z-order.md) for scope, lifetime and examples, and the [shared contract](../../contracts/dynamic-z-order.md) for implementation and verification.
