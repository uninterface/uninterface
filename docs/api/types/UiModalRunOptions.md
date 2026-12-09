# UiModalRunOptions

Per-invocation hooks for `UiModalControl<T>.run()`.

## API

### Import

```ts
import type { UiModalRunOptions } from '@uninterface/uninterface'
```

### Declaration

```ts
import type { UiModalCloseRequest, UiModalResult, UiModalSession } from '@uninterface/uninterface'

export type UiModalRunOptions<T> = {
  setup?(session: UiModalSession<T>): void | Promise<void>
  opened?(session: UiModalSession<T>): void | Promise<void>
  beforeClose?(
    request: UiModalCloseRequest<T>,
    session: UiModalSession<T>,
  ): boolean | Promise<boolean>
  teardown?(
    session: UiModalSession<T>,
    result: UiModalResult<T>,
  ): void | Promise<void>
}
```

### Type parameters

| Type parameter | Meaning |
| --- | --- |
| `T` | Value carried by a successfully completed run. |

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `setup` | `(session:` [`UiModalSession`](UiModalSession.md)`<T>) => void \| Promise<void>` | Optional. Prepare the business target before presentation. |
| `opened` | `(session:` [`UiModalSession`](UiModalSession.md)`<T>) => void \| Promise<void>` | Optional. Run after the presentation has opened. |
| `beforeClose` | `(request:` [`UiModalCloseRequest`](UiModalCloseRequest.md)`<T>, session:` [`UiModalSession`](UiModalSession.md)`<T>) => boolean \| Promise<boolean>` | Optional. Decide whether the current completion or dismissal request may proceed. Omission permits it. |
| `teardown` | `(session:` [`UiModalSession`](UiModalSession.md)`<T>, result:` [`UiModalResult`](UiModalResult.md)`<T>) => void \| Promise<void>` | Optional. Release run-owned resources after presentation cleanup, including partial setup failures. |

## Usage

Use `opened` for focus or content work after mounting and modality. `beforeClose` may await a child confirmation. The result supplied to `teardown` describes the outcome before any error thrown during teardown.

Hooks must terminate, cooperate with session.signal for asynchronous setup, and avoid awaiting the run's own result/disposal. Capture owned resources in the run closure. Teardown must tolerate incomplete setup. The modal never infers whether a form should reset, load or persist. Core catches hook failures before termination and relays them through the error outcome. Cleanup does not wait for asynchronous opened work, which could itself be awaiting completion. Such work must observe session.signal after awaits; late failures cannot replace a terminal outcome or affect another run. Required prerequisites belong in setup and cleanup in teardown.

Verify hook order, partial setup, teardown errors, cancellation and nested confirmation. See the [guide](../../guides/modals.md).
