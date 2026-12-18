# UiModalSession

Invocation-specific handle supplied to run hooks and UiModal slots.

## API

### Import

```ts
import type { UiModalSession } from '@uninterface/uninterface'
```

### Declaration

```ts
import type { UiModalCancelReason } from '@uninterface/uninterface'

export type UiModalSession<T> = {
  readonly id: number
  readonly signal: AbortSignal
  complete(value: T): Promise<boolean>
  cancel(reason?: UiModalCancelReason): Promise<boolean>
  fail(error: unknown): boolean
}
```

### Type parameters

| Type parameter | Meaning |
| --- | --- |
| `T` | Value carried by a successfully completed run. |

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `id` | `number` | Read-only. Stable identity of this particular run. |
| `signal` | `AbortSignal` | Read-only. Aborted when this run begins terminal cleanup. Business work must cooperate. |
| `complete` | `(value: T) => Promise<boolean>` | Request successful completion with the supplied value. |
| `cancel` | `(reason?:` [`UiModalCancelReason`](UiModalCancelReason.md)`) => Promise<boolean>` | Request cancellation through the close policy. |
| `fail` | `(error: unknown) => boolean` | Finish with the supplied failure. |

## Usage

- `id: number`: monotonic identity within its control; not a global identifier.
- `signal: AbortSignal`: aborted when terminal cleanup begins.
- `complete(value: T): Promise<boolean>`: request completion through the close guard.
- `cancel(reason?:` [`UiModalCancelReason`](UiModalCancelReason.md)`): Promise<boolean>` requests cancellation. The default reason is `cancel`.
- `fail(error: unknown): boolean`: synchronously request terminal error and cleanup, bypassing the guard.

True means an accepted transition, not a successful business operation. Complete/cancel resolve after cleanup; the run result records any cleanup failure. Stale handles, overlapping decisions and calls after terminal transition return false. Complete/cancel require the open phase; fail also works during setup. Retain this handle across awaits instead of looking up a later session.

Core rejects obsolete publication. Business work cooperates with the abort signal; cancellation does not undo dispatched operations. Verify stale handles, duplicate requests, close denial and explicit failure. See the [guide](../../guides/modals.md).
