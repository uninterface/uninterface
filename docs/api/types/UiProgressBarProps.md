# UiProgressBarProps

Inputs for passive observation of operation progress.

## API

### Import

```ts
import type { UiProgressBarProps } from '@uninterface/uninterface'
```

### Declaration

```ts
import type { UiThemeColor, UiZOrder } from '@uninterface/uninterface'

export interface UiProgressBarProps {
  'aria-label': string
  value?: number | null
  max?: number
  'aria-valuetext'?: string
  color?: UiThemeColor
  zOrder?: UiZOrder
}
```

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `aria-label` | `string` | Required nonempty accessible name for the operation. |
| `value` | `number \| null` | Optional. Current amount in the interval from zero through `max`. Omit or use `null` for indeterminate progress. |
| `max` | `number` | Optional. Positive finite upper bound. Defaults to `100`. |
| `aria-valuetext` | `string` | Optional localized wording for the current value. |
| `color` | [`UiThemeColor`](UiThemeColor.md) | Optional. Semantic theme role. Defaults to `'primary'`. |
| `zOrder` | [`UiZOrder`](UiZOrder.md) | Optional. Stacking declaration for the rendered bar. |

`aria-label` is required and nonempty. Max defaults to 100 and must be positive/finite. Null/omitted value selects an indeterminate horizontal bar; a numeric value must be finite and within `0..max`. Optional localized value text changes accessible wording only. Explicit color selects a supported theme role; omission selects `primary`. See [`UiProgressBar`](../components/UiProgressBar.md) for defaults and complete behavior.

## Ownership and implementation

The producer supplies progress, units, meaningful localized naming and operation lifetime. The component observes props without owning a task, cancellation, retry, success or announcements. Backends own paint/native integration; core preserves precise numeric meaning. See the [progress guide](../../guides/progress.md).

## Observable verification

Verify valid ranges/fractions, explicit rejection of invalid inputs, unknown versus zero progress, original accessible range, mode changes, and no completion event/automatic hiding at max.
