# UiFeedbackTargetOptions

Creation-time toast/notification policy: `duration?: number | null` (toast 5000ms, notification null), `maxVisible?: number | null` (3/5), `overflow?: UiFeedbackOverflow` (queue), `maxPending?: number | null` (unlimited), `pendingOverflow?: 'reject' | 'dismiss-oldest'` (reject), `placement?: UiFeedbackPlacement` (bottom-end/top-end), and `pauseOnHover?`, `pauseOnFocus?`, `pauseWhenHidden?` booleans (true). Counts are integers, visible positive and pending nonnegative; null explicitly means unlimited. Duration is finite nonnegative milliseconds or null for persistence. Values are captured at creation. Core owns admission/timing; backend owns layout and native exits. Verify finite/unlimited capacity, overflow decisions, remaining-time pauses and explicit remount for policy changes.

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
| `duration` | `number \| null` | Optional. Visible, unpaused milliseconds. Defaults to 5000 for toasts and `null` for notifications. Use `null` for persistence. |
| `maxVisible` | `number \| null` | Optional. Maximum simultaneous deliveries. Defaults to 3 for toasts and 5 for notifications. Use `null` for no limit. |
| `overflow` | [`UiFeedbackOverflow`](UiFeedbackOverflow.md) | Optional. Decide what happens when visible capacity is full. Defaults to `'queue'`. |
| `maxPending` | `number \| null` | Optional. Maximum queued deliveries. Omission or `null` allows an unlimited queue. |
| `pendingOverflow` | `'reject' \| 'dismiss-oldest'` | Optional. Decide what to do with a full queue. Defaults to `'reject'`. |
| `placement` | [`UiFeedbackPlacement`](UiFeedbackPlacement.md) | Optional. Anchor for the floating feedback. Defaults to `'bottom-end'` for toasts and `'top-end'` for notifications. |
| `pauseOnHover` | `boolean` | Optional. Pause the timer while the pointer is over the item. Defaults to `true`. |
| `pauseOnFocus` | `boolean` | Optional. Pause the timer while focus is within the item. Defaults to `true`. |
| `pauseWhenHidden` | `boolean` | Optional. Pause timers while the document is hidden. Defaults to `true`. |

## Usage

See [toasts and notifications](../../guides/toasts-and-notifications.md) for complete examples, consumer obligations and acceptance.
