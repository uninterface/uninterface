# UiUploadRegionControl

Factory-created workflow coordinator. See createUiUploadRegionControl for commands, ownership, lifetime and form coordination.

## API

### Import

```ts
import type { UiUploadRegionControl } from '@uninterface/uninterface'
```

### Declaration

```ts
import type {
  UiButtonBinding,
  UiUploadOutcome,
  UiUploadProgressBinding,
  UiUploadRegionBinding,
  UiUploadRegionState,
} from '@uninterface/uninterface'

export interface UiUploadRegionControl<H, M = unknown> {
  readonly state: UiUploadRegionState<H, M>
  readonly bindings: {
    readonly region: UiUploadRegionBinding
    readonly progress: UiUploadProgressBinding
    readonly cancelButton: UiButtonBinding
    readonly retryButton: UiButtonBinding
    readonly retryDeliveryButton: UiButtonBinding
    readonly removeButton: UiButtonBinding
  }
  acquire(files: readonly File[]): Promise<UiUploadOutcome<H, M>>
  retry(): Promise<UiUploadOutcome<H, M>>
  retryDelivery(): Promise<UiUploadOutcome<H, M>>
  cancel(): boolean
  remove(): Promise<boolean>
  releaseResult(): boolean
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
| `state` | [`UiUploadRegionState`](UiUploadRegionState.md)`<H, M>` | Read-only region state. |
| `bindings` | `{ readonly region:` [`UiUploadRegionBinding`](UiUploadRegionBinding.md)`; readonly progress:` [`UiUploadProgressBinding`](UiUploadProgressBinding.md)`; readonly cancelButton:` [`UiButtonBinding`](UiButtonBinding.md)`; readonly retryButton:` [`UiButtonBinding`](UiButtonBinding.md)`; readonly retryDeliveryButton:` [`UiButtonBinding`](UiButtonBinding.md)`; readonly removeButton:` [`UiButtonBinding`](UiButtonBinding.md)`; }` | Read-only. Region and progress bindings plus button actions. |
| `acquire` | `(files: readonly File[]) => Promise<`[`UiUploadOutcome`](UiUploadOutcome.md)`<H, M>>` | Validate and process a selection of browser files. |
| `retry` | `() => Promise<`[`UiUploadOutcome`](UiUploadOutcome.md)`<H, M>>` | Start a new transport attempt for the retained candidate. |
| `retryDelivery` | `() => Promise<`[`UiUploadOutcome`](UiUploadOutcome.md)`<H, M>>` | Repeat delivery using the completed upload result. |
| `cancel` | `() => boolean` | Request cancellation of the current upload attempt. |
| `remove` | `() => Promise<boolean>` | Remove the retained file under the current region policy. |
| `releaseResult` | `() => boolean` | Release workflow-owned result state for another acquisition. |
| `dispose` | `() => void` | Retire the control and prevent late publication. |

## Ownership and implementation

See the [upload workflow guide](../../guides/files.md) and [upload-region contract](../../contracts/upload-region.md).

## Observable verification

Exercise acquisition, cancellation/retry, failed delivery and owner disposal before late settlement. See [upload acceptance](../../contracts/upload-region.md#acceptance).