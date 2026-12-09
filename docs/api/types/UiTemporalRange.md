# UiTemporalRange

Represents the start and end of a date, time, or datetime interval.

## API

### Import

```ts
import type { UiTemporalRange } from '@uninterface/uninterface'
```

### Declaration

```ts
export interface UiTemporalRange<T = string> {
  start: T | null
  end: T | null
}
```

### Type parameters

| Type parameter | Meaning |
| --- | --- |
| `T` | The type of each boundary value. Defaults to `string`. |

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `start` | `T \| null` | Starting boundary. Use `null` for an open start when the options permit it. |
| `end` | `T \| null` | Ending boundary. Use `null` for an open end when the options permit it. |

## Ownership and implementation

Use a range for one business interval. Date ranges include both endpoints; time and datetime ranges exclude the end. See the [range contract](../../contracts/date-time.md#ranges) for open boundaries and overnight values.

## Observable verification

Verify equal-date, overnight, exclusive-end and allowed open-boundary normalization.
