# UiFeedbackPhase

Observable floating delivery lifecycle. Visible means admitted for presentation; the duration clock starts only after the backend reports presentation. Closing is already inactive but retains its native exit allocation. Queued dismissal skips rendering. Core owns state; backend exit completion releases capacity. Verify cancellation before mount and admission only after exit.

## API

### Import

```ts
import type { UiFeedbackPhase } from '@uninterface/uninterface'
```

### Declaration

```ts
export type UiFeedbackPhase = 'queued' | 'visible' | 'closing' | 'closed'
```

### Values

| Value | Meaning |
| --- | --- |
| `'queued'` | Waiting for admission to visible presentation. |
| `'visible'` | Currently presented. |
| `'closing'` | Dismissal started and presentation cleanup is pending. |
| `'closed'` | Delivery reached its terminal state. |

## Usage

See [toasts and notifications](../../guides/toasts-and-notifications.md) for complete examples, consumer obligations and acceptance.
