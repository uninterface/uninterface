# UiUploadFailureStage

Distinguishes candidate validation, byte transfer and delivery of a successful result.

## API

### Import

```ts
import type { UiUploadFailureStage } from '@uninterface/uninterface'
```

### Declaration

```ts
export type UiUploadFailureStage = 'validation' | 'upload' | 'delivery'
```

### Values

| Value | Meaning |
| --- | --- |
| `'validation'` | Candidate validation failed. |
| `'upload'` | Upload transport failed. |
| `'delivery'` | Delivery of a completed upload failed. |

## Ownership and implementation

See the [upload workflow guide](../../guides/files.md) and [upload-region contract](../../contracts/upload-region.md).

## Observable verification

Exercise acquisition, transfer and delivery failure separately; verify recovery follows the reported stage and delivery retry does not retransmit a successful upload. See the [shared workflow acceptance cases](../../contracts/upload-region.md#acceptance).
