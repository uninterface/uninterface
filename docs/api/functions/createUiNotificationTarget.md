# createUiNotificationTarget

Creates a notification destination in the current application. Call during component setup.

## API

### Import

```ts
import { createUiNotificationTarget } from '@uninterface/uninterface'
```

### Declaration

```ts
import type {
  UiFeedbackTargetOptions,
  UiFloatingFeedbackTarget,
} from '@uninterface/uninterface'

export declare function createUiNotificationTarget(
  options?: UiFeedbackTargetOptions,
): UiFloatingFeedbackTarget<'notification'>
```

### Parameters

| Parameter | Type | Meaning |
| --- | --- | --- |
| `options` | [`UiFeedbackTargetOptions`](../types/UiFeedbackTargetOptions.md) | Optional capacity, overflow, duration, placement and pause policy. |

### Returns

| Return value | Meaning |
| --- | --- |
| [`UiFloatingFeedbackTarget`](../types/UiFloatingFeedbackTarget.md)`<'notification'>` | A notification target scoped to the creating Vue component and application. |

## Usage

Create the target in component setup and connect a [feedback route](createUiFeedbackRoute.md). Use a notification when the message needs more room or its own actions. See [target options](../../guides/toasts-and-notifications.md#target-options) for duration,
placement, capacity, overflow and pause policies.

## Ownership and implementation

The target belongs to the creating Vue scope; choose a surviving owner for page-level delivery. See [floating feedback lifetime](../../guides/toasts-and-notifications.md#delivery-and-rich-content-lifetime).

## Observable verification

Use the [floating feedback checks](../../guides/toasts-and-notifications.md#observable-verification)
to verify delivery, accessible dismissal and cleanup in the chosen owner.
