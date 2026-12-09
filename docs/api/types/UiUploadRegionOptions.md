# UiUploadRegionOptions

Candidate validation, optional retry, live business restrictions and safe error mapping. Defaults: retry false; disabled/readonly false; cancellation allowed. Validation receives an abort signal; cancellation of an upload remains distinct from cancellation of validation on reset/disposal.

## API

### Import

```ts
import type { UiUploadRegionOptions } from '@uninterface/uninterface'
```

### Declaration

```ts
import type {
  UiFileDescriptor,
  UiUploadFailureStage,
  UiUploadIssue,
} from '@uninterface/uninterface'

export interface UiUploadRegionOptions {
  validateFile?: (
    file: UiFileDescriptor<File>,
    context: {
      readonly signal: AbortSignal
    },
  ) => UiUploadIssue | null | Promise<UiUploadIssue | null>
  retry?: boolean
  disabled?: () => boolean
  readonly?: () => boolean
  canCancel?: () => boolean
  describeError?: (error: unknown, stage: UiUploadFailureStage) => UiUploadIssue
}
```

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `validateFile` | `(file:` [`UiFileDescriptor`](UiFileDescriptor.md)`<File>, context: { readonly signal: AbortSignal; }) =>` [`UiUploadIssue`](UiUploadIssue.md) `\| null \| Promise<`[`UiUploadIssue`](UiUploadIssue.md) `\| null>` | Optional. Check a candidate before transport. Return `null` to accept or a safe issue to reject, and honor the signal if asynchronous. |
| `retry` | `boolean` | Optional. Enable a fresh attempt after transport failure. Defaults to `false`. |
| `disabled` | `() => boolean` | Optional. Reactive restriction on interaction. Omission leaves it enabled. |
| `readonly` | `() => boolean` | Optional. Reactive restriction on changes to the value. Omission allows editing. |
| `canCancel` | `() => boolean` | Optional. Reactive permission to cancel the upload. Omission permits cancellation. |
| `describeError` | `(error: unknown, stage:` [`UiUploadFailureStage`](UiUploadFailureStage.md)`) =>` [`UiUploadIssue`](UiUploadIssue.md) | Optional. Map an error and its workflow stage to safe user feedback. Omission uses localized fallback messages. |

## Ownership and implementation

See the [upload workflow guide](../../guides/files.md) and [upload-region contract](../../contracts/upload-region.md).

## Observable verification

Check destination, validation and recovery policy combinations. See [upload acceptance](../../contracts/upload-region.md#acceptance).