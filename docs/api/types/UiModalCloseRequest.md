# UiModalCloseRequest

Proposed non-error outcome presented to `beforeClose`.

## API

### Import

```ts
import type { UiModalCloseRequest } from '@uninterface/uninterface'
```

### Declaration

```ts
import type { UiModalResult } from '@uninterface/uninterface'

export type UiModalCloseRequest<T> = Exclude<
  UiModalResult<T>,
  { status: 'error' }
>
```

### Type parameters

| Type parameter | Meaning |
| --- | --- |
| `T` | Value carried by a successfully completed run. |

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `status` | `"cancelled" \| "completed"` | Identifies a completion or cancellation request. |
| `reason` | [`UiModalCancelReason`](UiModalCancelReason.md) | Required for the cancellation variant. Explains the requested dismissal. |
| `value` | `T` | Required for the completion variant. Carries the owner's result. |

## Usage

`{ status: 'completed'; value: T } | { status: 'cancelled'; reason: UiModalCancelReason }`

Return true to allow or false to deny. A denied completion does not publish its proposed value. A dirty-content guard can distinguish completion from abandonment without the modal knowing its hosted content. Terminal error and forced lifetime cleanup bypass the guard.

Core coordinates one decision at a time and ignores stale resolutions. Business code supplies policy. Verify denied/accepted cancellation and result-bearing completion. See [`UiModalRunOptions`](UiModalRunOptions.md).
