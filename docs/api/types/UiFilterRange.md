# UiFilterRange

`UiFilterRange<T>` has readonly optional minimum?: T and maximum?: T. Undefined means an absent endpoint; empty/whitespace bound text parses to absence. Use business read/write mapping if a query uses null or different names. Both absent endpoints do not automatically mean inactive: isActive/clear/write define business semantics. Inclusive/exclusive interpretation, units and date arithmetic are not inferred. The range control validates ordering through compare and optional rules. Verify empty/open/bounded ranges, codec failures and reversed ordering.

## API

### Import

```ts
import type { UiFilterRange } from '@uninterface/uninterface'
```

### Declaration

```ts
export interface UiFilterRange<T> {
  readonly minimum?: T
  readonly maximum?: T
}
```

### Type parameters

| Type parameter | Meaning |
| --- | --- |
| `T` | Business value of each range boundary. |

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `minimum` | `T` | Optional. Read-only. Lower comparison boundary. `null` leaves it unbounded. |
| `maximum` | `T` | Optional. Read-only. Upper comparison boundary. `null` leaves it unbounded. |

## Usage

See [built-in filters](../../guides/filter-patterns.md) and [filter adaptations](../../guides/filter-adaptations.md) for supported examples, ownership and observable checks.
