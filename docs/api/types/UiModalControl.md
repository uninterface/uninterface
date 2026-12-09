# UiModalControl

Factory-created modal interaction owner returned by `createUiModalControl<T>()`.

## API

### Import

```ts
import type { UiModalControl } from '@uninterface/uninterface'
```

### Declaration

```ts
import type { UiModalResult, UiModalRunOptions, UiModalSession } from '@uninterface/uninterface'

export type UiModalControl<T> = {
  readonly state: Readonly<{
    phase: 'idle' | 'setup' | 'opening' | 'open' | 'closing'
    pendingClose: boolean
    session: UiModalSession<T> | undefined
  }>
  run(options?: UiModalRunOptions<T>): Promise<UiModalResult<T>>
  dispose(): Promise<void>
}
```

### Type parameters

| Type parameter | Meaning |
| --- | --- |
| `T` | Value carried by a successfully completed run. |

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `state` | `Readonly<{ phase: "idle" \| "setup" \| "opening" \| "open" \| "closing"; pendingClose: boolean; session:` [`UiModalSession`](UiModalSession.md)`<T> \| undefined; }>` | Read-only. Tracks presentation phase, the pending close decision and the current session. |
| `run` | `(options?:` [`UiModalRunOptions`](UiModalRunOptions.md)`<T>) => Promise<`[`UiModalResult`](UiModalResult.md)`<T>>` | Start one presentation with per-run hooks and await its terminal result. |
| `dispose` | `() => Promise<void>` | Permanently retire the control. Abort pending setup and settle the active run after cleanup. Repeated calls are safe. |

## Usage

Setup is observable with its session already installed. After view close and teardown, idle is observable with the session and close guard cleared. A live idle observer may start a new run immediately. The old run still settles its own result. Setup/teardown belong to the invocation, not automatically to a form. One view can attach at a time. Hooks must cooperate with cancellation and must not await their own run/disposal. See the [modal guide](../../guides/modals.md) for usage and limits.

Core supplies transition guarantees; backends implement the presentation lifecycle; business code owns hosted resources. Verify read-only observations, all terminal outcomes, teardown ordering, concurrency and disposal races.
