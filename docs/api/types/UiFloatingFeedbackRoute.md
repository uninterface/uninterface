# UiFloatingFeedbackRoute

Factory-created route connected to UiFloatingFeedbackTarget. `send(message: UiFeedbackMessageSource, options?: UiFeedbackSendOptions): UiFloatingFeedbackHandle`, `reset(): void`, `dispose(): void`. Route reset/disposal affects only its own current deliveries, including queued entries; other routes remain intact. A rejected send returns a closed handle with reason rejected; sending after disposal throws. Producers own stale asynchronous guards. Core dispatches to the target and backend-native automatic presentation. Verify scoped cleanup, rich/ordinary sends and queued/exit lifecycle.

## API

### Import

```ts
import type { UiFloatingFeedbackRoute } from '@uninterface/uninterface'
```

### Declaration

```ts
import type {
  UiFeedbackMessageSource,
  UiFeedbackSendOptions,
  UiFloatingFeedbackHandle,
} from '@uninterface/uninterface'

export interface UiFloatingFeedbackRoute {
  send(
    message: UiFeedbackMessageSource,
    options?: UiFeedbackSendOptions,
  ): UiFloatingFeedbackHandle
  reset(): void
  dispose(): void
}
```

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `send` | `(message:` [`UiFeedbackMessageSource`](UiFeedbackMessageSource.md)`, options?:` [`UiFeedbackSendOptions`](UiFeedbackSendOptions.md)`) =>` [`UiFloatingFeedbackHandle`](UiFloatingFeedbackHandle.md) | Publish feedback to the route's target and return its delivery handle. |
| `reset` | `() => void` | Clear deliveries owned by this route. |
| `dispose` | `() => void` | Retire the route and its deliveries. |

## Usage

See [toasts and notifications](../../guides/toasts-and-notifications.md) for complete examples, consumer obligations and acceptance.
