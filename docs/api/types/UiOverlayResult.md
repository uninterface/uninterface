# UiOverlayResult

Discriminated result: `{ status: 'completed'; value: T } | { status: 'cancelled'; reason: UiOverlayCancelReason } | { status: 'error'; error: unknown }`. Generic T defaults to void. Completion can carry false/null/undefined without confusing cancellation. Result delivery follows presentation cleanup and teardown; combined failures preserve original and cleanup diagnostics through AggregateError. Hosted recoverable save errors do not automatically terminate a run. Verify all outcomes and original error identity.

## API

### Import

```ts
import type { UiOverlayResult } from '@uninterface/uninterface'
```

### Declaration

```ts
import type { UiOverlayCancelReason } from '@uninterface/uninterface'

export type UiOverlayResult<T = void> =
  | { status: 'completed'; value: T }
  | { status: 'cancelled'; reason: UiOverlayCancelReason }
  | { status: 'error'; error: unknown }
```

### Type parameters

| Type parameter | Meaning |
| --- | --- |
| `T` | Value carried by a successfully completed run. Defaults to `void`. |

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `status` | `"error" \| "completed" \| "cancelled"` | Discriminator for completion, cancellation or failure. |
| `error` | `unknown` | Original failure carried by the `'error'` variant. |
| `value` | `T` | Owner's result carried by the `'completed'` variant, including a void result. |
| `reason` | [`UiOverlayCancelReason`](UiOverlayCancelReason.md) | Dismissal reason carried by the `'cancelled'` variant. |

## Usage

See [drawers and popovers](../../guides/drawers-and-popovers.md) for composition, ownership and evidence limits.
