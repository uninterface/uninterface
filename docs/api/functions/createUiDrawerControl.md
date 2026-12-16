# createUiDrawerControl

Creates a factory-created `UiOverlayControl<T>` for an awaitable drawer interaction.

## API

### Import

```ts
import { createUiDrawerControl } from '@uninterface/uninterface'
```

### Declaration

```ts
import type { UiLifetimeParticipation, UiOverlayControl } from '@uninterface/uninterface'

export declare function createUiDrawerControl<T = void>(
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
| [`UiOverlayControl`](../types/UiOverlayControl.md)`<T>` | An awaitable modal drawer control. Its owner attaches a drawer view, starts runs and disposes the control. |

## Usage

Supply a [lifetime binding](../types/UiLifetimeBinding.md) to start disposal
when the owner ends. Deactivation alone leaves the run unchanged. Removing
the attached view can still interrupt it. The owner transitions synchronously.
Await the run result or `control.dispose()` for asynchronous teardown.
Activation can occur before the view mounts.

In an owning business component, attach the drawer view before starting a run. This excerpt assumes the `Customer` type and the run callbacks are supplied by that component.

```ts
const control = createUiDrawerControl<Customer>()
const result = await control.run({ setup, opened, beforeClose, teardown })
```

Attach one corresponding declared view before run. Drawer controls apply to modal mode only; persistent panel drawers use expansion ownership instead. Encapsulate the control and hooks inside a business component, expose its business method with defineExpose, and dispose the control when that owner ends.

The drawer uses the shared [`UiOverlayControl`](../types/UiOverlayControl.md) lifecycle. See [run composition](../../guides/drawers-and-popovers.md#encapsulate-the-business-operation) for setup, teardown, cancellation and reuse.
