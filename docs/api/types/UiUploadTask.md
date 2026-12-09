# UiUploadTask

File acquisition and upload: `UiUploadTask`

## API

### Import

```ts
import type { UiUploadTask } from '@uninterface/uninterface'
```

### Declaration

```ts
import type {
  UiFileDescriptor,
  UiUploadTaskState,
} from '@uninterface/uninterface'

export interface UiUploadTask<H, M = unknown> {
  readonly state: Readonly<UiUploadTaskState<H, M>>
  readonly result: Promise<UiFileDescriptor<H, M>>
  cancel(): void
  retry(): UiUploadTask<H, M>
}
```

### Type parameters

| Type parameter | Meaning |
| --- | --- |
| `H` | Retained file handle returned by upload. |
| `M` | Application metadata attached to the uploaded file. Defaults to `unknown`. |

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `state` | `Readonly<`[`UiUploadTaskState`](UiUploadTaskState.md)`<H, M>>` | Read-only. Current attempt state. |
| `result` | `Promise<`[`UiFileDescriptor`](UiFileDescriptor.md)`<H, M>>` | Read-only. Resolves with the successful retained descriptor or rejects with the attempt failure. |
| `cancel` | `() => void` | Cancel this upload attempt. |
| `retry` | `() =>` [`UiUploadTask`](UiUploadTask.md)`<H, M>` | Start a fresh attempt and return the new task. |

## Ownership and implementation

Local acquisition and remote persistence have separate owners. Descriptors carry identity and business values; transports own network requests and credentials. The upload controller owns task state and cancellation. Terminal status, error and value become visible together and agree with `result`. A cancellation observed before transport dispatch prevents the call. Later progress or settlement from a cancelled transport has no effect. Dispose it at the end of its business session. Views never invent a server endpoint.

See the [file acquisition and upload guide](../../guides/files.md) for usage and supported examples. Backends consume resolved view bindings rather than importing a particular business controller.

## Observable verification

Verify rejected replacement preserves the current file, cancellation prevents late result commitment, retry creates a new task, and preview-owned object URLs are revoked.
