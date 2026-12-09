# UiTemporalValue

Dates, times and intervals: `UiTemporalValue`

## API

### Import

```ts
import type { UiTemporalValue } from '@uninterface/uninterface'
```

### Declaration

```ts
import type { UiTemporalRange } from '@uninterface/uninterface'

export type UiTemporalValue<T = string> = T | UiTemporalRange<T> | null
```

### Type parameters

| Type parameter | Meaning |
| --- | --- |
| `T` | Type of each temporal value or interval boundary. Defaults to `string`. |

### Semantics

See [`UiTemporalRange`](UiTemporalRange.md) for the fields of the object variant.

### Variants

| Variant | Meaning |
| --- | --- |
| `T` | A single date, time, or datetime value. |
| [`UiTemporalRange<T>`](UiTemporalRange.md) | An interval configured for range editing. |
| `null` | No supplied value. |

## Ownership and implementation

Use the scalar, interval or absent value according to the control options. See the [temporal representations](../../contracts/date-time.md#ranges).

## Observable verification

Verify that an absent whole value, an incomplete endpoint and an explicitly open boundary remain distinct.
