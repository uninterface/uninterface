# UiColorMode

`type UiColorMode = 'light' | 'dark'` is the resolved appearance, independent of the user's preference or the native toolkit selector. It does not contain colors or imply a particular palette. Backends translate it into native theme resources covering the document and overlays. See [color mode](../../guides/color-mode.md).

## API

### Import

```ts
import type { UiColorMode } from '@uninterface/uninterface/theme'
```

### Declaration

```ts
export type UiColorMode = 'light' | 'dark'
```

### Values

| Value | Meaning |
| --- | --- |
| `'light'` | Use the light appearance. |
| `'dark'` | Use the dark appearance. |
