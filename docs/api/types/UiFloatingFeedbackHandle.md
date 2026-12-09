# UiFloatingFeedbackHandle

Extends [`UiFeedbackHandle`](UiFeedbackHandle.md), inheriting `active`, `update` and `dismiss`, with reactive readonly `id: string`, `phase: UiFeedbackPhase`, `reason: UiFeedbackCloseReason | undefined` and `closed: Promise<UiFeedbackCloseReason>`. Active means queued or visible. Update merges metadata or replaces its getter without resetting timeout/remounting rich content. Dismiss is context-free; stale operations are inert. Closed settles after native exit, or immediately if never presented. Core retains delivery identity while backends keep exiting surfaces alive. Verify queued update/cancellation, disposal, stale handles and retained draft identity.

## API

### Import

```ts
import type { UiFloatingFeedbackHandle } from '@uninterface/uninterface'
```

### Declaration

```ts
import type {
  UiFeedbackCloseReason,
  UiFeedbackHandle,
  UiFeedbackPhase,
} from '@uninterface/uninterface'

export interface UiFloatingFeedbackHandle extends UiFeedbackHandle {
  readonly id: string
  readonly phase: UiFeedbackPhase
  readonly reason: UiFeedbackCloseReason | undefined
  readonly closed: Promise<UiFeedbackCloseReason>
}
```

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `id` | `string` | Read-only. Stable identity for this delivery. |
| `phase` | [`UiFeedbackPhase`](UiFeedbackPhase.md) | Read-only. Current lifecycle phase for this delivery. |
| `reason` | [`UiFeedbackCloseReason`](UiFeedbackCloseReason.md) `\| undefined` | Read-only. Reason the delivery closed, when known. |
| `closed` | `Promise<`[`UiFeedbackCloseReason`](UiFeedbackCloseReason.md)`>` | Read-only. Settles after native exit cleanup (or immediately when never presented). |
| `active` | `boolean` | Read-only. Whether the delivery still accepts changes. |
| `update` | `(value: Partial<`[`UiFeedbackMessage`](UiFeedbackMessage.md)`> \| (() =>` [`UiFeedbackMessage`](UiFeedbackMessage.md)`)) => void` | Patch the current content, or replace its source with a getter. Inactive handles are inert. |
| `dismiss` | `() => void` | Request removal of this delivery. |

## Usage

See [toasts and notifications](../../guides/toasts-and-notifications.md) for complete examples, consumer obligations and acceptance.
