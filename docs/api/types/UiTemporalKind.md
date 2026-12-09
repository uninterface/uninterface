# UiTemporalKind

Identifies the kind of value a temporal editor handles.

## API

### Import

```ts
import type { UiTemporalKind } from '@uninterface/uninterface'
```

### Declaration

```ts
export type UiTemporalKind = 'date' | 'time' | 'datetime'
```

### Values

| Value | Meaning |
| --- | --- |
| `'date'` | Calendar date, such as `2026-12-07`. |
| `'time'` | Time of day, such as `14:30`. |
| `'datetime'` | Date and time together. [`UiTemporalOptions`](UiTemporalOptions.md) governs whether the value represents local wall-clock time or a UTC instant. |

## Ownership and implementation

The kind selects calendar dates, clock times or datetimes. See the [value and range rules](../../contracts/date-time.md#ranges).

## Observable verification

Check that each kind uses its corresponding format and boundary semantics.
