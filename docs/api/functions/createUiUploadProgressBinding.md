# createUiUploadProgressBinding

Projects one existing upload task into reusable progress presentation.

## API

### Import

```ts
import { createUiUploadProgressBinding } from '@uninterface/uninterface'
```

### Declaration

```ts
import type {
  UiButtonBinding,
  UiUploadIssue,
  UiUploadProgressBinding,
  UiUploadTask,
} from '@uninterface/uninterface'

export declare function createUiUploadProgressBinding<H, M = unknown>(
  task: UiUploadTask<H, M>,
  options?: {
    canCancel?: () => boolean
    cancelButton?: UiButtonBinding
    retryButton?: UiButtonBinding
    describeError?: (error: unknown) => UiUploadIssue
  },
): UiUploadProgressBinding
```

### Type parameters

| Type parameter | Meaning |
| --- | --- |
| `H` | Business handle in the upload task's successful descriptor. |
| `M` | Metadata type for that descriptor. Defaults to `unknown`. |

### Parameters

| Parameter | Type | Meaning |
| --- | --- | --- |
| `task` | [`UiUploadTask`](../types/UiUploadTask.md)`<H, M>` | Existing task whose identity, status and progress to present. |
| `options` | `{ canCancel?: () => boolean; cancelButton?:` [`UiButtonBinding`](../types/UiButtonBinding.md)`; retryButton?:` [`UiButtonBinding`](../types/UiButtonBinding.md)`; describeError?: (error: unknown) =>` [`UiUploadIssue`](../types/UiUploadIssue.md)`; }` | Optional cancellation restriction or replacement action, retry action, and safe error formatter. |

### Returns

| Return value | Meaning |
| --- | --- |
| [`UiUploadProgressBinding`](../types/UiUploadProgressBinding.md) | A progress binding for the existing task. The projection leaves task lifetime and retry ownership with the producer. |

## Usage

This template excerpt assumes `progress` is the binding returned for the current upload task.

```vue
<UiUploadProgress :binding="progress" announcement="polite" />
```

Use after an application-managed upload started from `UiFileInput`, or in another existing task
host. The [upload region control](createUiUploadRegionControl.md) already supplies a
`bindings.progress` projection that follows its current task. See [files](../../guides/files.md).

## Ownership and implementation

The binding exposes reactive status, filename and progress, along with guarded actions. Default
Cancel aborts the active task and becomes unavailable when it ends. A producer can instead
provide `cancelButton` to abandon failed recovery and clear the presentation. `canCancel`
can further restrict either action. The supplied action's disabled and loading state also apply.

Failure uses localized feedback. Provide `describeError` for safe custom wording. A throwing
formatter uses the fallback. The producer guards any supplied `retryButton` and replaces the
task and its binding for a fresh attempt. The projection owns no effects and needs no disposal.

## Observable verification

Verify measured/unknown progress, live cancellation permission, failure feedback, cancellation without an error, optional retry permission, task replacement, and that mounting/unmounting a progress view does not cancel a task.
