# UiModalResult

Discriminated outcome of an awaited modal run.

## API

### Import

```ts
import type { UiModalResult } from '@uninterface/uninterface'
```

### Declaration

```ts
import type { UiModalCancelReason } from '@uninterface/uninterface'

export type UiModalResult<T> =
  | { status: 'completed'; value: T }
  | { status: 'cancelled'; reason: UiModalCancelReason }
  | { status: 'error'; error: unknown }
```

### Type parameters

| Type parameter | Meaning |
| --- | --- |
| `T` | Value carried by a successfully completed run. |

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `status` | `"error" \| "cancelled" \| "completed"` | Discriminator for completion, cancellation or failure. |
| `error` | `unknown` | Original failure carried by the `'error'` variant. |
| `reason` | [`UiModalCancelReason`](UiModalCancelReason.md) | Dismissal reason carried by the `'cancelled'` variant. |
| `value` | `T` | Owner's result carried by the `'completed'` variant, including a void result. |

## Usage

Completion carries the business-supplied value, including null/false/undefined where T permits. Cancellation is normal flow with a reason. Error preserves the original caught value; combined operation/cleanup failures use AggregateError with the primary failure as cause. Do not assume every thrown value is an Error instance.

Core settles once after cleanup/teardown. Hosted code handles recoverable errors itself or explicitly relays terminal failure. No global catch for detached promises is installed. Verify distinct outcomes and error identity; see the [guide](../../guides/modals.md).
