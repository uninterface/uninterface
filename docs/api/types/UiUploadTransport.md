# UiUploadTransport

File acquisition and upload: `UiUploadTransport`

## API

### Import

```ts
import type { UiUploadTransport } from '@uninterface/uninterface'
```

### Declaration

```ts
import type {
  UiFileDescriptor,
  UiUploadContext,
} from '@uninterface/uninterface'

export type UiUploadTransport<H, M = unknown> = (
  file: UiFileDescriptor<File>,
  context: UiUploadContext,
) => Promise<UiFileDescriptor<H, M>>
```

### Type parameters

| Type parameter | Meaning |
| --- | --- |
| `H` | Retained file handle returned by upload. |
| `M` | Application metadata attached to the uploaded file. Defaults to `unknown`. |

### Parameters

| Parameter | Type | Meaning |
| --- | --- | --- |
| `file` | [`UiFileDescriptor`](UiFileDescriptor.md)`<File>` | Descriptor of the selected browser file. |
| `context` | [`UiUploadContext`](UiUploadContext.md) | Abort signal and progress reporting supplied by the upload controller. |

### Returns

| Return value | Meaning |
| --- | --- |
| `Promise<`[`UiFileDescriptor`](UiFileDescriptor.md)`<H, M>>` | Resolves with the uploaded file descriptor. Reject to report a transport failure. |

## Ownership and implementation

The application transport owns the request, endpoint and credentials. The controller coordinates its task and cancellation. See [file acquisition and uploads](../../guides/files.md).

## Observable verification

Check success, rejection, progress reporting and honoring the supplied cancellation signal.
