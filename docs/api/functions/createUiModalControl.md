# createUiModalControl

Creates a reusable `UiModalControl<T>` with no form or backend instance dependency.

## API

### Import

```ts
import { createUiModalControl } from '@uninterface/uninterface'
```

### Declaration

```ts
import type { UiLifetimeParticipation, UiModalControl } from '@uninterface/uninterface'

export declare function createUiModalControl<T>(
  options?: UiLifetimeParticipation<UiModalControl<T>>,
): UiModalControl<T>
```

### Type parameters

| Type parameter | Meaning |
| --- | --- |
| `T` | Business value delivered on successful completion. Specify the value type when the modal returns a result. |

### Parameters

| Parameter | Type | Meaning |
| --- | --- | --- |
| `options` | [`UiLifetimeParticipation`](../types/UiLifetimeParticipation.md)`<`[`UiModalControl`](../types/UiModalControl.md)`<T>>` | Optional lifetime and custom handlers for the reusable control. |

### Returns

| Return value | Meaning |
| --- | --- |
| [`UiModalControl`](../types/UiModalControl.md)`<T>` | A reusable modal control with per-run hooks and asynchronous disposal. |

## Usage

Supply a [lifetime binding](../types/UiLifetimeBinding.md) to start disposal
when the owner ends. Deactivation alone leaves the run unchanged. Removing
the attached view can still interrupt it. The owner transitions synchronously.
Await the run result or `control.dispose()` for asynchronous teardown.
Activation can occur before the view mounts.

Attach the modal view before starting a run. This excerpt assumes the business result type `Customer` and the run options.

```ts
const modal = createUiModalControl<Customer>()
const result = await modal.run(options)
```

The returned factory-created object owns run state, accepts per-run hooks and exposes asynchronous disposal. Attach it to one declared UiModal before invoking run. It is not a class or global modal service. Missing attachment, concurrent invocation and use after disposal produce error outcomes.

The business owner controls lifetime and must dispose when it ends. Core coordinates guarded transitions and stale callbacks; the attached backend supplies presentation. Verify sequential reuse, rejected concurrency and all result paths. See [`UiModalControl`](../types/UiModalControl.md) and the [guide](../../guides/modals.md).
