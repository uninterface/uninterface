# UiUploadController

File acquisition and upload: `UiUploadController`

## API

### Import

```ts
import type { UiUploadController } from '@uninterface/uninterface'
```

### Declaration

```ts
import type { UiFileDescriptor, UiUploadTask } from '@uninterface/uninterface'

export interface UiUploadController<H, M = unknown> {
  readonly tasks: ReadonlyMap<string, UiUploadTask<H, M>>
  upload(file: UiFileDescriptor<File>): UiUploadTask<H, M>
  dispose(): void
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
| `tasks` | `ReadonlyMap<string,` [`UiUploadTask`](UiUploadTask.md)`<H, M>>` | Read-only. Tracked upload tasks keyed by attempt identity. |
| `upload` | `(file:` [`UiFileDescriptor`](UiFileDescriptor.md)`<File>) =>` [`UiUploadTask`](UiUploadTask.md)`<H, M>` | Start processing a browser file descriptor and return its task. |
| `dispose` | `() => void` | End the controller's work and cancel owned tasks. |

## Ownership and implementation

The controller owns transfer attempts and cancellation. Dispose it when the owning upload session ends. See [file acquisition and uploads](../../guides/files.md).

## Observable verification

Check cancellation and disposal settle active attempts without accepting late transport results.
