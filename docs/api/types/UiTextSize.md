# UiTextSize

Used by [uiTextStyle](../functions/uiTextStyle.md).

## API

### Import

```ts
import type { UiTextSize } from '@uninterface/uninterface'
```

### Declaration

```ts
export type UiTextSize = -2 | -1 | 0 | 1 | 2
```

## Usage

Five ordered text sizes, from extra small to extra large. Zero selects the
backend's ordinary text size and line height. Each step is a theme selection
independent of the surrounding text size and the control-size strategy.
