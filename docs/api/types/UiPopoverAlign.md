# UiPopoverAlign

Union start | center | end; default start. Requests alignment along the preferred attachment side. Horizontal start/end follow anchor writing direction; along a vertical edge they align top/bottom. Viewport constraints can adjust final geometry. Backend mechanics own positioning; business content stays mounted through repositioning. Verify all alignments, RTL, long content and visual viewport changes.

## API

### Import

```ts
import type { UiPopoverAlign } from '@uninterface/uninterface'
```

### Declaration

```ts
export type UiPopoverAlign = 'start' | 'center' | 'end'
```

### Values

| Value | Meaning |
| --- | --- |
| `'start'` | Align with the start of the anchor on the cross axis. |
| `'center'` | Center on the anchor's cross axis. |
| `'end'` | Align with the end of the anchor on the cross axis. |

## Usage

See [drawers and popovers](../../guides/drawers-and-popovers.md) for composition, ownership and evidence limits.
