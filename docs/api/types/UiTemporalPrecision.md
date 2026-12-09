# UiTemporalPrecision

Dates, times and intervals: `UiTemporalPrecision`

## API

### Import

```ts
import type { UiTemporalPrecision } from '@uninterface/uninterface'
```

### Declaration

```ts
export type UiTemporalPrecision = 'minute' | 'second' | 'millisecond'
```

### Values

| Value | Meaning |
| --- | --- |
| `'minute'` | Keep hours and minutes. |
| `'second'` | Keep seconds in addition to hours and minutes. |
| `'millisecond'` | Keep fractional seconds to millisecond precision. |

## Ownership and implementation

Precision limits the accepted canonical clock units. See the [temporal guide](../../guides/temporal-inputs.md) for free-form editor normalization and canonical codec limits.

## Observable verification

Check equivalent omitted zero units and rejection of nonzero units below the configured precision in the canonical codec.
