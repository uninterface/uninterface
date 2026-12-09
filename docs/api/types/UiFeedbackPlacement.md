# UiFeedbackPlacement

Creation-time viewport placement; start/end follow document direction. Backend-owned bounded scrolling accommodates changing-height content. Placement does not change queue admission or native modality. Separate targets at the same location may overlap; share a target for coordinated placement. Verify corners/center, narrow/RTL rendering and modal-local scope.

## API

### Import

```ts
import type { UiFeedbackPlacement } from '@uninterface/uninterface'
```

### Declaration

```ts
export type UiFeedbackPlacement =
  | 'top-start'
  | 'top-center'
  | 'top-end'
  | 'bottom-start'
  | 'bottom-center'
  | 'bottom-end'
```

### Values

| Value | Meaning |
| --- | --- |
| `'top-start'` | Top edge at logical start. |
| `'top-center'` | Centered along the top edge. |
| `'top-end'` | Top edge at logical end. |
| `'bottom-start'` | Bottom edge at logical start. |
| `'bottom-center'` | Centered along the bottom edge. |
| `'bottom-end'` | Bottom edge at logical end. |

## Usage

See [toasts and notifications](../../guides/toasts-and-notifications.md) for complete examples, consumer obligations and acceptance.
