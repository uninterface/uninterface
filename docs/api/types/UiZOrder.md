# UiZOrder

Outward stacking declaration.

## API

### Import

```ts
import type { UiZOrder } from '@uninterface/uninterface'
```

### Declaration

```ts
import type { UiZBand, UiZReference } from '@uninterface/uninterface'

export type UiZOrder = {
  band?: UiZBand
  parent?: UiZReference
  layer?: string
} & (
  | {
      position?: number
      above?: never
      below?: never
    }
  | {
      position?: never
      above?: readonly UiZReference[]
      below?: readonly UiZReference[]
    }
)
```

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `band` | [`UiZBand`](UiZBand.md) | Optional. Select the participant's semantic stacking band. |
| `parent` | [`UiZReference`](UiZReference.md) | Optional. Attach this participant to a stacking parent. Supply either `parent` or `layer`. |
| `layer` | `string` | Optional. Resolve a named layer. Supply either `layer` or `parent`. |
| `position` | `number` | Optional finite numeric ordering. Use this or relative comparisons. |
| `above` | `readonly` [`UiZReference`](UiZReference.md)`[]` | Optional. Order above the referenced peers in the same band and parent. Omit when using `position`. |
| `below` | `readonly` [`UiZReference`](UiZReference.md)`[]` | Optional. Order below the referenced peers in the same band and parent. Omit when using `position`. |

`{ band?: UiZBand; parent?: UiZReference; layer?: string }` combined with either `{ position?: number }` or `{ above?: readonly UiZReference[]; below?: readonly UiZReference[] }`. Position must be finite. Layer and parent are alternatives. Comparisons require the same band and parent; unresolved comparative refs remain pending.

## Ownership and verification

See the [stacking guide](../../guides/dynamic-z-order.md) for scope, lifetime and examples, and the [shared contract](../../contracts/dynamic-z-order.md) for implementation and verification.
