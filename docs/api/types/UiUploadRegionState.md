# UiUploadRegionState

Read-only reactive workflow observations. file projects the destination field, task exposes observation without retry/cancel bypass, and pendingResult retains a successful result awaiting delivery. busy covers validation, transfer and delivery.

## API

### Import

```ts
import type { UiUploadRegionState } from '@uninterface/uninterface'
```

### Declaration

```ts
import type {
  UiFileDescriptor,
  UiUploadFailureStage,
  UiUploadIssue,
  UiUploadRegionPhase,
  UiUploadTask,
} from '@uninterface/uninterface'

export interface UiUploadRegionState<H, M = unknown> {
  readonly phase: UiUploadRegionPhase
  readonly file: UiFileDescriptor<H, M> | null
  readonly candidate: UiFileDescriptor<File> | null
  readonly task: Pick<UiUploadTask<H, M>, 'state' | 'result'> | null
  readonly pendingResult: UiFileDescriptor<H, M> | null
  readonly issue: UiUploadIssue | null
  readonly failureStage: UiUploadFailureStage | null
  readonly busy: boolean
  readonly canAcquire: boolean
  readonly canCancel: boolean
  readonly canRetry: boolean
  readonly canRetryDelivery: boolean
  readonly canRemove: boolean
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
| `phase` | [`UiUploadRegionPhase`](UiUploadRegionPhase.md) | Read-only. Current phase of candidate acquisition, transfer or delivery. |
| `file` | [`UiFileDescriptor`](UiFileDescriptor.md)`<H, M> \| null` | Read-only. Retained file descriptor, if any. |
| `candidate` | [`UiFileDescriptor`](UiFileDescriptor.md)`<File> \| null` | Read-only. Browser file currently considered by the workflow. |
| `task` | `Pick<`[`UiUploadTask`](UiUploadTask.md)`<H, M>, 'state' \| 'result'> \| null` | Read-only. Observation-only handle to the current transport attempt. |
| `pendingResult` | [`UiFileDescriptor`](UiFileDescriptor.md)`<H, M> \| null` | Read-only. Uploaded descriptor awaiting successful delivery. |
| `issue` | [`UiUploadIssue`](UiUploadIssue.md) `\| null` | Read-only. Current user-facing workflow issue. |
| `failureStage` | [`UiUploadFailureStage`](UiUploadFailureStage.md) `\| null` | Read-only. Stage of the current failure, if any. |
| `busy` | `boolean` | Read-only. Whether acquisition, upload or delivery work is active. |
| `canAcquire` | `boolean` | Read-only. Whether the owner can acquire a new file. |
| `canCancel` | `boolean` | Read-only. Whether current upload cancellation is allowed. |
| `canRetry` | `boolean` | Read-only. Whether a failed transport attempt can be repeated. |
| `canRetryDelivery` | `boolean` | Read-only. Whether a completed upload can be delivered again. |
| `canRemove` | `boolean` | Read-only. Whether a retained file can currently be removed. |

## Ownership and implementation

See the [upload workflow guide](../../guides/files.md) and [upload-region contract](../../contracts/upload-region.md).

## Observable verification

Check occupied, pending and recovery states through accepted replacement and failure. See [upload acceptance](../../contracts/upload-region.md#acceptance).