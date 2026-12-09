# UiUploadOutcome

Awaitable acquisition/recovery result. Expected validation, transfer and delivery failures become outcomes and feedback; blocked, cancelled and superseded attempts cannot commit.

## API

### Import

```ts
import type { UiUploadOutcome } from '@uninterface/uninterface'
```

### Declaration

```ts
import type {
  UiFileDescriptor,
  UiUploadFailureStage,
  UiUploadIssue,
} from '@uninterface/uninterface'

export type UiUploadOutcome<H, M = unknown> =
  | {
      status: 'completed'
      file: UiFileDescriptor<H, M>
    }
  | {
      status: 'rejected'
      issue: UiUploadIssue
    }
  | {
      status: 'failed'
      stage: UiUploadFailureStage
      issue: UiUploadIssue
    }
  | {
      status: 'blocked' | 'cancelled' | 'superseded'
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
| `status` | `"completed" \| "rejected" \| "failed" \| "superseded" \| "cancelled" \| "blocked"` | Discriminator for the acquisition, transport or delivery result. |
| `file` | [`UiFileDescriptor`](UiFileDescriptor.md)`<H, M>` | Descriptor delivered by the `'completed'` outcome. |
| `issue` | [`UiUploadIssue`](UiUploadIssue.md) | Safe feedback for `'rejected'` validation or a `'failed'` stage. |
| `stage` | [`UiUploadFailureStage`](UiUploadFailureStage.md) | Failing workflow stage, when `status` is `'failed'`. |

### Variants

| Variant | Meaning |
| --- | --- |
| `completed` | Carries the delivered descriptor. |
| `rejected` | Candidate validation rejected the file and supplied an issue. |
| `failed` | Carries the failing stage and its issue. |
| `blocked`, `cancelled`, `superseded` | No completed descriptor was delivered by this attempt. |

## Ownership and implementation

See the [upload workflow guide](../../guides/files.md) and [upload-region contract](../../contracts/upload-region.md).

## Observable verification

Handle every outcome discriminator without committing blocked, cancelled or superseded work. Verify a successful typed result is delivered once and late results cannot publish after disposal. See the [shared workflow acceptance cases](../../contracts/upload-region.md#acceptance).
