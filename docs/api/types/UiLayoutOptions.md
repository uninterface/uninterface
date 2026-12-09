# UiLayoutOptions

Interface  for reusable layout policies. All members are optional: Used for UiLayout props and computed/control-produced bindings. Business code expresses arrangement/allocation rather than margins, pixels, or classes. The [UiLayout reference](../components/UiLayout.md) defines defaults, valid combinations, bounds, and acceptance rules. Core validates the current supplied options; omitted values receive component defaults. A division array must match the current participating child count. Coordinate dependent changes in one computed binding; see [responsive layouts](../../guides/responsive-layouts.md).

## API

### Import

```ts
import type { UiLayoutOptions } from '@uninterface/uninterface'
```

### Declaration

```ts
export interface UiLayoutOptions {
  direction?: 'horizontal' | 'vertical'
  align?: 'start' | 'center' | 'end' | 'stretch' | 'baseline'
  division?: 'content' | 'equal' | readonly (number | 'content')[]
  width?: 'content' | 'full'
  height?: 'content' | 'full'
  wrap?: boolean
  scroll?: 'none' | 'horizontal' | 'vertical' | 'both'
}
```

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `direction` | `'horizontal' \| 'vertical'` | Optional. Main axis used to arrange content. |
| `align` | `'start' \| 'center' \| 'end' \| 'stretch' \| 'baseline'` | Optional. Alignment of content on the cross axis. |
| `division` | `'content' \| 'equal' \| readonly (number \| 'content')[]` | Optional. Allocate the main axis between child regions. |
| `width` | `'content' \| 'full'` | Optional. Inline-size behavior of the layout. |
| `height` | `'content' \| 'full'` | Optional. Choose content height or fill the available block size. |
| `wrap` | `boolean` | Optional. Allow content to wrap where the layout supports wrapping. |
| `scroll` | `'none' \| 'horizontal' \| 'vertical' \| 'both'` | Optional. Select the internal scroll axis for a bounded layout. |
