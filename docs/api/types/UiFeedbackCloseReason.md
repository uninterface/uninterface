# UiFeedbackCloseReason

Identifies why a floating feedback delivery became inactive.

## API

### Import

```ts
import type { UiFeedbackCloseReason } from '@uninterface/uninterface'
```

### Declaration

```ts
export type UiFeedbackCloseReason =
  | 'dismissed'
  | 'timeout'
  | 'overflow'
  | 'rejected'
  | 'reset'
  | 'disposed'
  | 'presentation-error'
```

### Values

Explains why a floating delivery became inactive. `handle.reason` is available when closure starts. `handle.closed` settles with that reason when cleanup completes. An already-closing item keeps its original reason when target disposal forces cleanup. Core owns reasons, and the backend reports user close or native exit. Verify admission and cleanup for each reason.

| Value | Meaning |
| --- | --- |
| `'dismissed'` | Dismissed through an explicit request. |
| `'timeout'` | The delivery's visible duration expired. |
| `'overflow'` | Displaced by the target's overflow policy. |
| `'rejected'` | The target declined the delivery. |
| `'reset'` | Closed by feedback reset. |
| `'disposed'` | Closed when its owner was disposed. |
| `'presentation-error'` | The presentation failed. |

## Usage

See [toasts and notifications](../../guides/toasts-and-notifications.md) for complete examples, consumer obligations and acceptance.
