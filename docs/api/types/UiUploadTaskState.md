# UiUploadTaskState

File acquisition and upload: `UiUploadTaskState`

## API

### Import

```ts
import type { UiUploadTaskState } from '@uninterface/uninterface'
```

### Declaration

```ts
import type {
  UiFileDescriptor,
  UiUploadProgressValue,
  UiUploadStatus,
} from '@uninterface/uninterface'

export interface UiUploadTaskState<H, M = unknown> {
  id: string
  file: UiFileDescriptor<File>
  status: UiUploadStatus
  progress: UiUploadProgressValue
  error: unknown
  value: UiFileDescriptor<H, M> | null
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
| `id` | `string` | Identity of the attempt. |
| `file` | [`UiFileDescriptor`](UiFileDescriptor.md)`<File>` | Browser file supplied to this attempt. |
| `status` | [`UiUploadStatus`](UiUploadStatus.md) | Current transport state. |
| `progress` | [`UiUploadProgressValue`](UiUploadProgressValue.md) | Latest reported byte counts. |
| `error` | `unknown` | Transport error, when present. |
| `value` | [`UiFileDescriptor`](UiFileDescriptor.md)`<H, M> \| null` | Successful retained descriptor, or `null` until available. |

## Ownership and implementation

Observe this state for the current attempt rather than inferring progress from a view. See [file acquisition and uploads](../../guides/files.md).

## Observable verification

Check progress, status and failure observations for a single attempt, including cancellation.
