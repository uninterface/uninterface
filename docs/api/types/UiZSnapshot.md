# UiZSnapshot

One immutable domain allocation version.

## API

### Import

```ts
import type { UiZSnapshot } from '@uninterface/uninterface'
```

### Declaration

```ts
import type {
  UiZBand,
  UiZResolved as ZResolved,
} from '@uninterface/uninterface'

interface ZSlot {
  readonly band: UiZBand
  readonly depth: number
  readonly width: number
}

export interface UiZSnapshot {
  readonly version: number
  readonly slots: readonly ZSlot[]
  readonly entries: readonly ZResolved[]
}
```

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `version` | `number` | Read-only. Registry snapshot revision. |
| `slots` | `readonly ZSlot[]` | Read-only. Resolved stacking slots. |
| `entries` | `readonly ZResolved[]` | Read-only. Resolved registered participants. |

Readonly `version`, `slots` (`band`, `depth`, `width`) and `entries: readonly UiZResolved[]`. All entries share the slot vector. Schema growth and numeric changes publish together; snapshots must not be mutated.

## Ownership and verification

See the [stacking guide](../../guides/dynamic-z-order.md) for scope, lifetime and examples, and the [shared contract](../../contracts/dynamic-z-order.md) for implementation and verification.
