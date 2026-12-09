# UiTextStyleOptions

Options for [uiTextStyle](../functions/uiTextStyle.md)

## API

### Import

```ts
import type { UiTextStyleOptions } from '@uninterface/uninterface'
```

### Declaration

```ts
import type { UiTextSize, UiTextWeight } from '@uninterface/uninterface'

export interface UiTextStyleOptions {
  size?: UiTextSize
  weight?: UiTextWeight
  tone?: 'muted'
  maxLines?: number
}
```

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `size` | [`UiTextSize`](UiTextSize.md) | Optional. Selects a theme size and its readable line height. |
| `weight` | [`UiTextWeight`](UiTextWeight.md) | Optional. Selects a theme font weight. |
| `tone` | `'muted'` | Optional. Uses the theme's readable secondary foreground. |
| `maxLines` | `number` | Optional. Limits the visible lines and draws an ellipsis on overflow. |

## Usage

All options are optional. Each omitted option leaves that property to the
existing cascade. The binding creates no wrapper and preserves HTML semantics.
