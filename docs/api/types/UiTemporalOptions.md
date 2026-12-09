# UiTemporalOptions

Dates, times and intervals: `UiTemporalOptions`

## API

### Import

```ts
import type { UiTemporalOptions } from '@uninterface/uninterface'
```

### Declaration

```ts
import type {
  UiTemporalEligibility,
  UiTemporalPrecision,
  UiTemporalRange,
} from '@uninterface/uninterface'

export interface UiTemporalOptions {
  range?: boolean
  precision?: UiTemporalPrecision
  valueMode?: 'local' | 'utc'
  timeZone?: string
  disambiguation?: 'reject' | 'earlier' | 'later'
  defaultTime?: string
  allowOpenStart?: boolean
  allowOpenEnd?: boolean
  allowUnrestricted?: boolean
  allowEmptyRange?: boolean
  allowed?: UiTemporalEligibility
  dateAllowed?: UiTemporalEligibility
  timeAllowed?: UiTemporalEligibility
  rangeAllowed?: (range: UiTemporalRange) => boolean
}
```

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `range` | `boolean` | Optional. Use a [start/end value](UiTemporalRange.md). Defaults to `false`. |
| `precision` | [`UiTemporalPrecision`](UiTemporalPrecision.md) | Optional. Finest accepted time unit for time and datetime values. Defaults to `'minute'`. |
| `valueMode` | `'local' \| 'utc'` | Optional. Choose local wall-clock or UTC-instant datetime values. Defaults to `'local'`. |
| `timeZone` | `string` | Required when editing local clock values with `valueMode: 'utc'`. Display and editing zone for the instant. Accepts an IANA zone or fixed offset. |
| `disambiguation` | `'reject' \| 'earlier' \| 'later'` | Optional. Handle overlapping local clock times when editing an instant. Defaults to `'reject'`. |
| `defaultTime` | `string` | Optional. Clock value to use when a datetime entry supplies a date alone. |
| `allowOpenStart` | `boolean` | Optional. Allow `start: null` for an unbounded start. |
| `allowOpenEnd` | `boolean` | Optional. Allow `end: null` for an unbounded end. |
| `allowUnrestricted` | `boolean` | Optional. Allow both endpoints to be unbounded when both open boundaries are permitted. |
| `allowEmptyRange` | `boolean` | Optional. Allow equal boundaries for a datetime range. |
| `allowed` | [`UiTemporalEligibility`](UiTemporalEligibility.md) | Optional. Synchronous eligibility rule or lookup for a single value or a range endpoint. |
| `dateAllowed` | [`UiTemporalEligibility`](UiTemporalEligibility.md) | Optional. Additional eligibility rule for the displayed date part of a datetime. |
| `timeAllowed` | [`UiTemporalEligibility`](UiTemporalEligibility.md) | Optional. Additional eligibility rule for the displayed time part of a datetime. |
| `rangeAllowed` | `(range:` [`UiTemporalRange`](UiTemporalRange.md)`) => boolean` | Optional. Synchronous business eligibility check over the parsed interval. |

Equal date boundaries describe one included day; equal clock boundaries describe 24 hours. Time-only ranges have a within-day start and a positive duration no greater than 24 hours; an end clock at or before start means the following day. Explicit canonical ends such as 26:00 remain valid within that limit. Open time boundaries use ordinary 00:00–23:59 clock values. Longer intervals require datetime or another representation.

## Ownership and implementation

The [temporal contract](../../contracts/date-time.md) defines normalization, timezone, eligibility and open-boundary interactions for these options.

## Observable verification

Verify option combinations for precision, timezone disambiguation, default time, open bounds and eligibility.
