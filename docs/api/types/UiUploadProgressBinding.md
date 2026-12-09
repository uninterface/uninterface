# UiUploadProgressBinding

Producer-independent progress target. Projects file identity, transfer state, measured bytes, safe failure feedback and optional guarded Cancel/Retry actions. Observing or unmounting it never owns task lifetime.

## API

### Import

```ts
import type { UiUploadProgressBinding } from '@uninterface/uninterface'
```

### Declaration

```ts
import type {
  UiButtonBinding,
  UiUploadIssue,
  UiUploadProgressValue,
  UiUploadStatus,
} from '@uninterface/uninterface'

export interface UiUploadProgressBinding {
  readonly target: 'upload-progress'
  readonly status: UiUploadStatus | 'idle'
  readonly fileName: string | null
  readonly progress: Readonly<UiUploadProgressValue> | null
  readonly issue: UiUploadIssue | null
  readonly cancelButton: UiButtonBinding | null
  readonly retryButton: UiButtonBinding | null
}
```

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `target` | `'upload-progress'` | Read-only. Identifies the upload-progress contract. |
| `status` | [`UiUploadStatus`](UiUploadStatus.md) `\| 'idle'` | Read-only. State of the current task, or idle. |
| `fileName` | `string \| null` | Read-only. Display name of the current candidate, if any. |
| `progress` | `Readonly<`[`UiUploadProgressValue`](UiUploadProgressValue.md)`> \| null` | Read-only. Reported byte counts, when available. |
| `issue` | [`UiUploadIssue`](UiUploadIssue.md) `\| null` | Read-only. Localizable failure feedback, when present. |
| `cancelButton` | [`UiButtonBinding`](UiButtonBinding.md) `\| null` | Read-only. Bound cancel action, when offered. |
| `retryButton` | [`UiButtonBinding`](UiButtonBinding.md) `\| null` | Read-only. Bound retry action, when offered. |

## Ownership and implementation

See the [upload workflow guide](../../guides/files.md) and [upload-region contract](../../contracts/upload-region.md).

The issue describes transfer failure only; candidate validation and delivery errors belong to the workflow/region. Retry starts a fresh attempt through the producer, which must update the binding to follow that attempt. Failed-transfer Cancel abandons recovery through its producer, which must clear the recovery binding; an already failed task cannot be aborted again. A file descriptor does not grant retry permission. Cancelled uploads may supply Retry without an error; this is producer policy, not a requirement of the view.

## Observable verification

Verify the current attempt exposes progress and available cancellation or retry operations. See [upload acceptance](../../contracts/upload-region.md#acceptance).