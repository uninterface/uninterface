# UiUploadRegionPhase

Workflow phase, separate from transfer status. Failure/cancel returns to ready; delivery failure retains the successful result and blocks acquisition.

## API

### Import

```ts
import type { UiUploadRegionPhase } from '@uninterface/uninterface'
```

### Declaration

```ts
export type UiUploadRegionPhase =
  | 'ready'
  | 'validating'
  | 'uploading'
  | 'delivering'
  | 'occupied'
  | 'delivery-failed'
  | 'disposed'
```

### Values

| Value | Meaning |
| --- | --- |
| `'ready'` | Ready to accept a candidate under current restrictions. |
| `'validating'` | Checking an acquired candidate. |
| `'uploading'` | Transport is in progress. |
| `'delivering'` | Passing the completed result to its destination. |
| `'occupied'` | The region has a retained file. |
| `'delivery-failed'` | A completed upload could not be delivered. |
| `'disposed'` | The region's owner ended the session. |

## Ownership and implementation

See the [upload workflow guide](../../guides/files.md) and [upload-region contract](../../contracts/upload-region.md).

## Observable verification

Compare the exposed phase with acquisition, transfer, delivery and association transitions; verify phase alone never grants an operation denied by live permissions. See the [shared workflow acceptance cases](../../contracts/upload-region.md#acceptance).
