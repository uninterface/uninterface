# UiFeedbackContentContext

Per-delivery content-slot argument: `readonly item: UiFloatingFeedbackHandle`, `readonly feedback: UiFeedbackMessage`, `dismiss(): void`. Feedback is current semantic metadata with UiTextSource values; resolve/use getters appropriately in custom components. The slot is invoked only for presented content. Business components own internal sessions; core supplies stable delivery identity and backend supplies its native shell. Verify different concurrent content components and metadata updates without draft remount.

## API

### Import

```ts
import type { UiFeedbackContentContext } from '@uninterface/uninterface'
```

### Declaration

```ts
import type {
  UiFeedbackMessage,
  UiFloatingFeedbackHandle,
} from '@uninterface/uninterface'

export interface UiFeedbackContentContext {
  readonly item: UiFloatingFeedbackHandle
  readonly feedback: UiFeedbackMessage
  dismiss(): void
}
```

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `item` | [`UiFloatingFeedbackHandle`](UiFloatingFeedbackHandle.md) | Read-only. Handle for this floating feedback delivery. |
| `feedback` | [`UiFeedbackMessage`](UiFeedbackMessage.md) | Read-only. Current message content for this delivery. |
| `dismiss` | `() => void` | Request dismissal of this delivery. |

## Usage

See [toasts and notifications](../../guides/toasts-and-notifications.md) for complete examples, consumer obligations and acceptance.
