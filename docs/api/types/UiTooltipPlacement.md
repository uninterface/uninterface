# UiTooltipPlacement

Supplemental descriptions: `UiTooltipPlacement`

## API

### Import

```ts
import type { UiTooltipPlacement } from '@uninterface/uninterface'
```

### Declaration

```ts
export type UiTooltipPlacement = 'top' | 'bottom' | 'left' | 'right'
```

### Values

| Value | Meaning |
| --- | --- |
| `'top'` | Place the tooltip above the host. |
| `'bottom'` | Place the tooltip below the host. |
| `'left'` | Place the tooltip at the physical left. |
| `'right'` | Place the tooltip at the physical right. |

## Ownership and implementation

Placement is a request; the backend resolves the actual position within the viewport.

See [supplemental descriptions](../../guides/navigation-and-tooltips.md).

## Observable verification

Check physical left/right placement in both directions and viewport-constrained positioning.
