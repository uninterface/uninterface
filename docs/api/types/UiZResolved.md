# UiZResolved

Readonly diagnostic result for one participant.

## API

### Import

```ts
import type { UiZResolved } from '@uninterface/uninterface'
```

### Declaration

```ts
import type { UiZBand, UiZHandle } from '@uninterface/uninterface'

type ZOrder = {
  band?: UiZBand
  parent?: UiZHandle
} & (
  | {
      position?: number
      above?: never
      below?: never
    }
  | {
      position?: never
      above?: readonly UiZHandle[]
      below?: readonly UiZHandle[]
    }
)

export interface UiZResolved {
  readonly band: UiZBand
  readonly parent?: UiZHandle
  readonly order?: ZOrder
  readonly sequence?: number
  readonly materialized: boolean
  readonly handle: UiZHandle
  readonly chain: readonly UiZHandle[]
  readonly digits: readonly number[]
  readonly value: number
  readonly elevation: number
  readonly pending: readonly UiZHandle[]
  readonly source: string
}
```

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `band` | [`UiZBand`](UiZBand.md) | Read-only. Resolved semantic band. |
| `parent` | [`UiZHandle`](UiZHandle.md) | Optional. Read-only. Resolved parent participant, if any. |
| `order` | [`UiZResolved`](UiZResolved.md)`['order']` | Optional. Read-only. Normalized stacking declaration, if supplied. |
| `sequence` | `number` | Optional. Read-only. Authored sequence used to break ties, when supplied. |
| `materialized` | `boolean` | Read-only. Whether the resolved participant needs a materialized stacking surface. |
| `handle` | [`UiZHandle`](UiZHandle.md) | Read-only. Registered identity of this participant. |
| `chain` | `readonly` [`UiZHandle`](UiZHandle.md)`[]` | Read-only. Handles in its resolved stacking chain. |
| `digits` | `readonly number[]` | Read-only. Packed ordering digits. |
| `value` | `number` | Read-only. Numeric CSS stacking value. |
| `elevation` | `number` | Read-only. Constraint-derived elevation, before sequence tie-breaking. Presentation only. |
| `pending` | `readonly` [`UiZHandle`](UiZHandle.md)`[]` | Read-only. References whose ordering could not yet be resolved. |
| `source` | `string` | Read-only. Diagnostic source of the registration. |

`band`, `parent`, normalized `order`, authored `sequence`, `handle`, `chain`, `digits`, numeric `value`, `elevation`, unresolved `pending` handles, `source`, and `materialized`. `elevation` is the constraint-derived presentation elevation before sequence tie-breaking; it is distinct from the packed CSS value. Read through `useUiZOrder().resolved`; undefined before client registration or after removal. Values are outputs, not authoring inputs.

## Ownership and verification

See the [stacking guide](../../guides/dynamic-z-order.md) for scope, lifetime and examples, and the [shared contract](../../contracts/dynamic-z-order.md) for implementation and verification.
