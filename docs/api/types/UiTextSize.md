# UiTextSize

Type-only export from `@uninterface/uninterface` used by [uiTextStyle](../functions/uiTextStyle.md).

```ts
type UiTextSize = -2 | -1 | 0 | 1 | 2
```

Five ordered text sizes, from extra small to extra large. Zero selects the
backend's ordinary text size and line height. Each step is a theme selection
independent of the surrounding text size and the control-size strategy.
