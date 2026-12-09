# UiZPartOrder

Ordering inside one allocation scope.

## API

### Import

```ts
import type { UiZPartOrder } from '@uninterface/uninterface'
```

### Declaration

```ts
import type { UiZBand, UiZPartSelector } from '@uninterface/uninterface'

export type UiZPartOrder = {
  band?: UiZBand
} & (
  | {
      position?: number
      above?: never
      below?: never
    }
  | {
      position?: never
      above?: readonly UiZPartSelector[]
      below?: readonly UiZPartSelector[]
    }
)
```

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `band` | [`UiZBand`](UiZBand.md) | Optional. Select the local semantic band. |
| `position` | `number` | Optional finite numeric ordering. Use this or relative comparisons. |
| `above` | `readonly` [`UiZPartSelector`](UiZPartSelector.md)`[]` | Optional. Order above named local peers. Omit when using `position`. |
| `below` | `readonly` [`UiZPartSelector`](UiZPartSelector.md)`[]` | Optional. Order below named local peers. Omit when using `position`. |

Optional `band: UiZBand` with finite `position`, OR `above`/`below` arrays of `UiZPartSelector`. It cannot change the allocation parent. A child component and its allocation have separate identities.

## Ownership and verification

See the [stacking guide](../../guides/dynamic-z-order.md) for scope, lifetime and examples, and the [shared contract](../../contracts/dynamic-z-order.md) for implementation and verification.
