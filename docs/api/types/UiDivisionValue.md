# UiDivisionValue

The allocation of one participating [`UiLayout`](../components/UiLayout.md#space-division-and-ordering) child.

## API

### Import

```ts
import type { UiDivisionValue } from '@uninterface/uninterface'
```

### Declaration

```ts
export type UiDivisionValue = 'content' | 'preferred' | number
```

### Values

| Value | Meaning |
| --- | --- |
| `'content'` | Adaptive horizontal width or intrinsic vertical height. |
| `'preferred'` | Preferred intrinsic width subject to the child's own constraints, or intrinsic vertical height. |
| `number` | Positive finite weight sharing remaining space on a full axis. A lone weight takes the entire remainder. |

Use these in a [positional array](UiLayoutDivision.md) or with a [division control](UiDivisionControl.md).
For a separate calculation using the same proportions, see
[normalizeUiLayoutWeights](../functions/normalizeUiLayoutWeights.md).
