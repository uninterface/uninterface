# UiOverlayControl

Factory-created interaction owner shared by createUiDrawerControl and createUiPopoverControl. Generic T defaults to void. Import from @uninterface/uninterface.

## API

### Import

```ts
import type { UiOverlayControl } from '@uninterface/uninterface'
```

### Declaration

```ts
import type { UiOverlayResult, UiOverlayRunOptions, UiOverlaySession } from '@uninterface/uninterface'

export type UiOverlayControl<T = void> = {
  readonly state: Readonly<{
    phase: 'idle' | 'setup' | 'opening' | 'open' | 'closing'
    pendingClose: boolean
    session: UiOverlaySession<T> | undefined
  }>
  run(options?: UiOverlayRunOptions<T>): Promise<UiOverlayResult<T>>
  dispose(): Promise<void>
}
```

### Type parameters

| Type parameter | Meaning |
| --- | --- |
| `T` | Value carried by a successfully completed run. Defaults to `void`. |

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `state` | `Readonly<{ phase: "idle" \| "setup" \| "opening" \| "open" \| "closing"; pendingClose: boolean; session:` [`UiOverlaySession`](UiOverlaySession.md)`<T> \| undefined; }>` | Read-only. Tracks presentation phase, the pending close decision and the current session. |
| `run` | `(options?:` [`UiOverlayRunOptions`](UiOverlayRunOptions.md)`<T>) => Promise<`[`UiOverlayResult`](UiOverlayResult.md)`<T>>` | Start one presentation with per-run hooks and await its terminal result. |
| `dispose` | `() => Promise<void>` | Permanently retire the control. Abort pending setup and settle the active run after cleanup. Repeated calls are safe. |

## Usage

One attached view and one active run per owner. Missing view, disposed owner and concurrent invocation return error outcomes. An idle observer may start a new run after close and teardown when the owner and view remain live. The same state change clears the old session and close guard. See the [shared run guarantees](UiModalControl.md). The engine is shared with UiModal; modality is a view responsibility. Verify denied concurrency, sequential reuse and owner cleanup.

See [drawers and popovers](../../guides/drawers-and-popovers.md) for composition, ownership and evidence limits.
