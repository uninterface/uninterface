# createUiUploadController

Creates a controller for application-supplied file transfers.

## API

### Import

```ts
import { createUiUploadController } from '@uninterface/uninterface'
```

### Declaration

```ts
import type {
  UiLifetimeParticipation,
  UiUploadController,
  UiUploadTransport,
} from '@uninterface/uninterface'

export declare function createUiUploadController<H, M = unknown>(options: {
  transport: UiUploadTransport<H, M>
} & UiLifetimeParticipation<UiUploadController<NoInfer<H>, NoInfer<M>>>): UiUploadController<H, M>
```

### Type parameters

| Type parameter | Meaning |
| --- | --- |
| `H` | Business handle in a successful transport result. |
| `M` | Optional metadata type for the successful descriptor. Defaults to `unknown`. |

### Parameters

| Parameter | Type | Meaning |
| --- | --- | --- |
| `options` | `{ transport:` [`UiUploadTransport`](../types/UiUploadTransport.md)`<H, M>; } &` [`UiLifetimeParticipation`](../types/UiLifetimeParticipation.md)`<`[`UiUploadController`](../types/UiUploadController.md)`<NoInfer<H>, NoInfer<M>>>` | Application-provided transport that uploads a local descriptor and returns a business descriptor. |

### Returns

| Return value | Meaning |
| --- | --- |
| [`UiUploadController`](../types/UiUploadController.md)`<H, M>` | An upload controller that creates and tracks tasks. Its owner disposes it at the end of the business session. |

Pass a [lifetime binding](../types/UiLifetimeBinding.md) to dispose the control
when its activity ends. Optional custom `lifetimePolicy` handlers require a
binding. Inactivity alone preserves the session. [Lifetime contract](../../contracts/lifetime.md#participating-controls)

## Usage

Supply a compatible [transport](../types/UiUploadTransport.md) and call `upload(file)` on the
returned [controller](../types/UiUploadController.md). See the
[retained-file example](../../guides/files.md#retained-file-workflow) for acquisition, progress
and delivery together.

## Ownership and implementation

The transport owns network requests and receives an abort signal. The controller owns task
state and cancellation. Dispose it when its business owner ends. A failed or completed task's
`retry()` creates a new task. A retry call on an active task returns that task.

## Observable verification

Verify that cancelling an active task settles it and blocks late transport results. Check that
retry after a failed task starts a separate attempt and that disposal cancels active tasks.
