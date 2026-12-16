# createUiPopoverControl

Creates a factory-created `UiOverlayControl<T>` for an awaitable popover interaction.

## API

### Import

```ts
import { createUiPopoverControl } from '@uninterface/uninterface'
```

### Declaration

```ts
import type { UiLifetimeParticipation, UiOverlayControl } from '@uninterface/uninterface'

export declare function createUiPopoverControl<T = void>(
  options?: UiLifetimeParticipation<UiOverlayControl<T>>,
): UiOverlayControl<T>
```

### Type parameters

| Type parameter | Meaning |
| --- | --- |
| `T` | Value delivered on successful completion. Defaults to `void`. |

### Parameters

| Parameter | Type | Meaning |
| --- | --- | --- |
| `options` | [`UiLifetimeParticipation`](../types/UiLifetimeParticipation.md)`<`[`UiOverlayControl`](../types/UiOverlayControl.md)`<T>>` | Optional lifetime and custom handlers for the reusable control. |

### Returns

| Return value | Meaning |
| --- | --- |
| [`UiOverlayControl`](../types/UiOverlayControl.md)`<T>` | An awaitable popover control. Its owner attaches a view, starts runs and disposes the control. |

## Usage

Supply a [lifetime binding](../types/UiLifetimeBinding.md) to start disposal
when the owner ends. Deactivation alone leaves the run unchanged. Removing
the attached view can still interrupt it. The owner transitions synchronously.
Await the run result or `control.dispose()` for asynchronous teardown.
Activation can occur before the view mounts.

Attach the popover view before starting a run. This excerpt assumes the business result type `Customer` and the run callbacks.

```ts
const control = createUiPopoverControl<Customer>()
const result = await control.run({ setup, opened, beforeClose, teardown })
```

Attach one corresponding UiPopover view before run. The popover is nonmodal by default; its view can explicitly request modality. Encapsulate the control and hooks inside a business component, expose its business method with defineExpose, and dispose the control when that owner ends.

The popover uses the shared [`UiOverlayControl`](../types/UiOverlayControl.md) lifecycle. See [run composition](../../guides/drawers-and-popovers.md#encapsulate-the-business-operation) for setup, teardown, cancellation and reuse.
