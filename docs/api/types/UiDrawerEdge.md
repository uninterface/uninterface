# UiDrawerEdge

Union start | end | top | bottom. Drawer default is end. Start/end follow the rendered writing direction; top/bottom attach to the corresponding viewport or docking-host edge. Core validates vocabulary; the backend supplies themed dimensions, safe-area clearance and scrolling. This does not select docking, displacement, compactness or modality. Verify all edges in LTR/RTL and narrow viewports.

## API

### Import

```ts
import type { UiDrawerEdge } from '@uninterface/uninterface'
```

### Declaration

```ts
export type UiDrawerEdge = 'start' | 'end' | 'top' | 'bottom'
```

### Values

| Value | Meaning |
| --- | --- |
| `'start'` | Logical inline start. Follows document direction. |
| `'end'` | Logical inline end. Follows document direction. |
| `'top'` | Physical top. |
| `'bottom'` | Physical bottom. |

## Usage

See [drawers and popovers](../../guides/drawers-and-popovers.md) for composition, ownership and evidence limits.
