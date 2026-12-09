# createUiPopoverControl

Creates a factory-created `UiOverlayControl<T>` for an awaitable popover interaction.

## API

### Import

```ts
import { createUiPopoverControl } from '@uninterface/uninterface'
```

### Declaration

```ts
import type { UiOverlayControl } from '@uninterface/uninterface'

export declare function createUiPopoverControl<T = void>(): UiOverlayControl<T>
```

### Type parameters

| Type parameter | Meaning |
| --- | --- |
| `T` | Value delivered on successful completion. Defaults to `void`. |

### Returns

| Return value | Meaning |
| --- | --- |
| [`UiOverlayControl`](../types/UiOverlayControl.md)`<T>` | An awaitable popover control. Its owner attaches a view, starts runs and disposes the control. |

## Usage

Attach the popover view before starting a run. This excerpt assumes the business result type `Customer` and the run callbacks.

```ts
const control = createUiPopoverControl<Customer>()
const result = await control.run({ setup, opened, beforeClose, teardown })
```

Attach one corresponding UiPopover view before run. The popover is nonmodal by default; its view can explicitly request modality. Encapsulate the control and hooks inside a business component, expose its business method with defineExpose, and dispose the control when that owner ends.

The popover uses the shared [`UiOverlayControl`](../types/UiOverlayControl.md) lifecycle. See [run composition](../../guides/drawers-and-popovers.md#encapsulate-the-business-operation) for setup, teardown, cancellation and reuse.