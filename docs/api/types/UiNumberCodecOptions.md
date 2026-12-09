# UiNumberCodecOptions

Options for [createUiNumberCodec](../functions/createUiNumberCodec.md). Supply a formatting locale.

## API

### Import

```ts
import type { UiNumberCodecOptions } from '@uninterface/uninterface'
```

### Declaration

```ts
export type UiNumberCodecOptions = {
  locale: string
  min?: number
  max?: number
  allowNegative?: boolean
  excessPrecision?: 'round' | 'reject'
} & (
  | {
      scale: number
      maximumFractionDigits?: never
    }
  | {
      scale?: never
      maximumFractionDigits?: number
    }
)
```

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `locale` | `string` | Formatting locale supported by `Intl.NumberFormat`. Accepts BCP 47 tags and underscores as separators. Locale data and numbering systems come from the runtime's `Intl` implementation. |
| `scale` | `number` | Store a safe integer scaled by `10 ** scale`. Accepts integers from 0 to 20. For example, a scale of 2 stores `12.50` as `1250`. |
| `maximumFractionDigits` | `number` | Optional. Round or reject input at this precision and return an ordinary finite number. Accepts integers from 0 to 20 and defaults to 20 when `scale` is omitted. |
| `excessPrecision` | `"round" \| "reject"` | Optional. Select `'round'` (the default, with ties away from zero) or `'reject'` for input beyond the configured precision. |
| `min` | `number` | Optional. Inclusive lower parse bound evaluated after quantization. Use safe integer stored units with `scale` and finite ordinary numbers otherwise. |
| `max` | `number` | Optional. Inclusive upper parse bound evaluated after quantization. Use safe integer stored units with `scale` and finite ordinary numbers otherwise. |
| `allowNegative` | `boolean` | Optional. Defaults to `true`. Set to `false` to reject a minus sign before rounding and require a nonnegative value when formatting. |

## Usage

Supply at most one of `scale` and `maximumFractionDigits`. When both bounds are supplied, `min` must be at most `max`.

The application selects sign policy, precision, and bounds for the field. Requiredness, optional absence, and rules involving other values belong to the consuming composition.
