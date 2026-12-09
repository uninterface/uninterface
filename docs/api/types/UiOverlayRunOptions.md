# UiOverlayRunOptions

Per-run optional hooks: setup(session), opened(session), beforeClose(request, session) and teardown(session, result). All may return promises; beforeClose must resolve to boolean. Generic T defaults to void.

## API

### Import

```ts
import type { UiOverlayRunOptions } from '@uninterface/uninterface'
```

### Declaration

```ts
import type { UiOverlayCloseRequest, UiOverlayResult, UiOverlaySession } from '@uninterface/uninterface'

export type UiOverlayRunOptions<T = void> = {
  setup?(session: UiOverlaySession<T>): void | Promise<void>
  opened?(session: UiOverlaySession<T>): void | Promise<void>
  beforeClose?(
    request: UiOverlayCloseRequest<T>,
    session: UiOverlaySession<T>,
  ): boolean | Promise<boolean>
  teardown?(
    session: UiOverlaySession<T>,
    result: UiOverlayResult<T>,
  ): void | Promise<void>
}
```

### Type parameters

| Type parameter | Meaning |
| --- | --- |
| `T` | Value carried by a successfully completed run. Defaults to `void`. |

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `setup` | `(session:` [`UiOverlaySession`](UiOverlaySession.md)`<T>) => void \| Promise<void>` | Optional. Prepare the business target before presentation. |
| `opened` | `(session:` [`UiOverlaySession`](UiOverlaySession.md)`<T>) => void \| Promise<void>` | Optional. Run after the presentation has opened. |
| `beforeClose` | `(request:` [`UiOverlayCloseRequest`](UiOverlayCloseRequest.md)`<T>, session:` [`UiOverlaySession`](UiOverlaySession.md)`<T>) => boolean \| Promise<boolean>` | Optional. Decide whether the current completion or dismissal request may proceed. Omission permits it. |
| `teardown` | `(session:` [`UiOverlaySession`](UiOverlaySession.md)`<T>, result:` [`UiOverlayResult`](UiOverlayResult.md)`<T>) => void \| Promise<void>` | Optional. Release run-owned resources after presentation cleanup, including partial setup failures. |

## Usage

Setup completes before presentation. Opened follows mounted presentation and may request editor focus. Teardown follows presentation cleanup, including partial setup failures. Hooks belong inside the reusable business composition. They must terminate and cooperate with session.signal. Never await the run itself or dispose the owner from its hooks. Terminal cleanup does not await asynchronous opened work; late work must check its signal. Core captures hook failures and preserves cleanup diagnostics. Verify order, rejection, abort cooperation and stale work.

See [drawers and popovers](../../guides/drawers-and-popovers.md) for composition, ownership and evidence limits.
