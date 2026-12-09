# UiFeedbackOverflow

Controls admission when visible feedback capacity is full.

## API

### Import

```ts
import type { UiFeedbackOverflow } from '@uninterface/uninterface'
```

### Declaration

```ts
export type UiFeedbackOverflow = 'queue' | 'dismiss-oldest' | 'reject'
```

### Values

Exiting surfaces still use capacity until cleanup completes. Pending capacity has its own overflow policy. Verify bursts, persistent occupants, and reset during exit.

| Value | Meaning |
| --- | --- |
| `'queue'` | Queue deliveries in arrival order until a visible slot opens. |
| `'dismiss-oldest'` | Dismiss the oldest active delivery. Preserve the newest replacements during exit bursts. |
| `'reject'` | Return an already-closed handle with reason `rejected` when visible capacity is full. |

## Usage

See [toasts and notifications](../../guides/toasts-and-notifications.md) for complete examples, consumer obligations and acceptance.
