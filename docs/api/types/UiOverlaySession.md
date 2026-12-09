# UiOverlaySession

Run-specific handle supplied to hooks and content slots; generic T defaults to void. Read-only id and signal identify the run and cooperative abort lifetime. complete(value: T): Promise<boolean> and cancel(reason?: UiOverlayCancelReason): Promise<boolean> consult beforeClose, return false for denial/stale/overlapping requests, and resolve after accepted cleanup. fail(error): boolean requests terminal error and bypasses veto.

## API

### Import

```ts
import type { UiOverlaySession } from '@uninterface/uninterface'
```

### Declaration

```ts
import type { UiOverlayCancelReason } from '@uninterface/uninterface'

export type UiOverlaySession<T = void> = {
  readonly id: number
  readonly signal: AbortSignal
  complete(value: T): Promise<boolean>
  cancel(reason?: UiOverlayCancelReason): Promise<boolean>
  fail(error: unknown): boolean
}
```

### Type parameters

| Type parameter | Meaning |
| --- | --- |
| `T` | Value carried by a successfully completed run. Defaults to `void`. |

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `id` | `number` | Read-only. Stable identity of this particular run. |
| `signal` | `AbortSignal` | Read-only. Aborted when this run begins terminal cleanup. Business work must cooperate. |
| `complete` | `(value: T) => Promise<boolean>` | Request successful completion with the supplied value. |
| `cancel` | `(reason?:` [`UiOverlayCancelReason`](UiOverlayCancelReason.md)`) => Promise<boolean>` | Request cancellation through the close policy. |
| `fail` | `(error: unknown) => boolean` | Finish with the supplied failure. |

## Usage

Keep this handle across awaits; never retrieve a newer session to publish old work. Cleanup failure appears in the run result even if closure was accepted. Core owns identity and settlement; the business owns operations and must cooperate with signal. Verify late callbacks and exactly-once completion.

See [drawers and popovers](../../guides/drawers-and-popovers.md) for composition, ownership and evidence limits.
