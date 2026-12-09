# UiOverlayCloseRequest

Non-error outcome passed to beforeClose: `{ status: 'completed'; value: T } | { status: 'cancelled'; reason: UiOverlayCancelReason }`. Generic T defaults to void. Returning false preserves the session; returning true accepts the transition. The business can distinguish accepted completion from abandonment without frame knowledge of forms. Terminal errors and forced view/owner removal bypass this policy. Verify denial followed by acceptance and pending-decision races.

## API

### Import

```ts
import type { UiOverlayCloseRequest } from '@uninterface/uninterface'
```

### Declaration

```ts
import type { UiOverlayResult } from '@uninterface/uninterface'

export type UiOverlayCloseRequest<T = void> = Exclude<
  UiOverlayResult<T>,
  { status: 'error' }
>
```

### Type parameters

| Type parameter | Meaning |
| --- | --- |
| `T` | Value carried by a successfully completed run. Defaults to `void`. |

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `status` | `"cancelled" \| "completed"` | Identifies a completion or cancellation request. |
| `reason` | [`UiOverlayCancelReason`](UiOverlayCancelReason.md) | Required for the cancellation variant. Explains the requested dismissal. |
| `value` | `T` | Required for the completion variant. Carries the owner's result. |

## Usage

See [drawers and popovers](../../guides/drawers-and-popovers.md) for composition, ownership and evidence limits.
