# UiFeedbackTargetOptions

Choose where toasts and notifications appear, how long they stay visible and how the queue handles new deliveries. Core captures these options when you create the target. The backend arranges the items and reports when each exit finishes.

## API

### Import

```ts
import type { UiFeedbackTargetOptions } from '@uninterface/uninterface'
```

### Declaration

```ts
import type {
  UiFeedbackOverflow,
  UiFeedbackPlacement,
} from '@uninterface/uninterface'

export interface UiFeedbackTargetOptions {
  presentation?: 'application' | 'local'
  duration?: number | null
  maxVisible?: number | null
  overflow?: UiFeedbackOverflow
  maxPending?: number | null
  pendingOverflow?: 'reject' | 'dismiss-oldest'
  placement?: UiFeedbackPlacement
  pauseOnHover?: boolean
  pauseOnFocus?: boolean
  pauseWhenHidden?: boolean
}
```

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `presentation` | `'application' \| 'local'` | Optional. Both kinds default to `'application'` and follow the topmost managed modal in the same app. A managed dialog or native popover opened inside a delivery delays transfer to a newer modal for the whole target. If its host closes first, the target and interaction return together to the previous modal or page. `'local'` keeps the creator's overlay destination. The creating scope owns lifetime in both cases. [Modal presentation](../../guides/toasts-and-notifications.md#modal-presentation) |
| `duration` | `number \| null` | Optional. Finite, nonnegative milliseconds of visible, unpaused time. Defaults to 5000 for toasts and `null` for notifications. Use `null` for persistence. |
| `maxVisible` | `number \| null` | Optional. Maximum simultaneous deliveries as a positive integer. Defaults to 3 for toasts and 5 for notifications. Use `null` for no limit. |
| `overflow` | [`UiFeedbackOverflow`](UiFeedbackOverflow.md) | Optional. Decide what happens when visible capacity is full. Defaults to `'queue'`. |
| `maxPending` | `number \| null` | Optional. Maximum queued deliveries as a nonnegative integer. Omission or `null` allows an unlimited queue. |
| `pendingOverflow` | `'reject' \| 'dismiss-oldest'` | Optional. Decide what to do with a full queue. Defaults to `'reject'`. |
| `placement` | [`UiFeedbackPlacement`](UiFeedbackPlacement.md) | Optional. Anchor for the floating feedback. Defaults to `'bottom-end'` for toasts and `'top-end'` for notifications. |
| `pauseOnHover` | `boolean` | Optional. Pause the timer while the pointer is over the item. Defaults to `true`. |
| `pauseOnFocus` | `boolean` | Optional. Pause the timer while focus is within the item. Defaults to `true`. |
| `pauseWhenHidden` | `boolean` | Optional. Pause timers while the document is hidden. Defaults to `true`. |

## Usage

See [toasts and notifications](../../guides/toasts-and-notifications.md) for complete examples, consumer obligations and acceptance.
