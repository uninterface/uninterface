# createUiFeedbackRoute

Connects a message producer to an explicit feedback target.

## API

### Import

```ts
import { createUiFeedbackRoute } from '@uninterface/uninterface'
```

### Declaration

```ts
import type {
  UiFeedbackRoute,
  UiFeedbackTarget,
  UiFloatingFeedbackRoute,
  UiFloatingFeedbackTarget,
} from '@uninterface/uninterface'

export declare function createUiFeedbackRoute(options: {
  target: UiFloatingFeedbackTarget
}): UiFloatingFeedbackRoute
export declare function createUiFeedbackRoute(options: {
  target: UiFeedbackTarget
}): UiFeedbackRoute
```

### Parameters

| Parameter | Type | Meaning |
| --- | --- | --- |
| `options` | `{ target:` [`UiFloatingFeedbackTarget`](../types/UiFloatingFeedbackTarget.md)`; }`<br>`{ target:` [`UiFeedbackTarget`](../types/UiFeedbackTarget.md)`; }` | Feedback target shared by one or more message producers. |

### Returns

| Return value | Meaning |
| --- | --- |
| [`UiFloatingFeedbackRoute`](../types/UiFloatingFeedbackRoute.md) | Handles queued deliveries for a floating target. |
| [`UiFeedbackRoute`](../types/UiFeedbackRoute.md) | Handles the sending route’s current delivery for a placed target. |

This route connects explicitly to a factory-created target. `send(messageOrGetter)` returns an individual update/dismiss handle. `reset` is a context-free callback clearing this route's delivery; `dispose` clears its delivery and rejects future sends. Other routes sharing the target are unaffected by route cleanup. Core owns routing and lifetime; the UiNotice backend owns presentation. Verify replacement, stale-handle isolation, scoped reset and target disposal. Producers must still guard stale asynchronous sends.

See [feedback routing](../../guides/feedback-routing.md) for complete usage, reset subscriptions and lifecycle obligations.

For floating targets, the route returns queued delivery handles and accepts optional per-item duration/content on send. Target policy replaces notice single-current semantics for this overload. See [toasts and notifications](../../guides/toasts-and-notifications.md).
