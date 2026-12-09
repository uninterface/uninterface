# UiUploadStatus

File acquisition and upload: `UiUploadStatus`

## API

### Import

```ts
import type { UiUploadStatus } from '@uninterface/uninterface'
```

### Declaration

```ts
export type UiUploadStatus =
  | 'queued'
  | 'uploading'
  | 'complete'
  | 'failed'
  | 'cancelled'
```

### Values

| Value | Meaning |
| --- | --- |
| `'queued'` | Waiting to begin transfer. |
| `'uploading'` | Transferring the file. |
| `'complete'` | The transport returned the uploaded value. |
| `'failed'` | The transport failed. |
| `'cancelled'` | The attempt was cancelled. |

## Ownership and implementation

This status describes one transfer attempt; the controller owns its transitions. See [file acquisition and uploads](../../guides/files.md).

## Observable verification

Check transitions from queued/uploading to the applicable terminal outcome.
