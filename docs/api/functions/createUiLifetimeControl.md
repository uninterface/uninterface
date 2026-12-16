# createUiLifetimeControl

Create an owner for one business activity, independent of any mounted view.

## API

### Import

```ts
import { createUiLifetimeControl } from '@uninterface/uninterface'
```

### Declaration

```ts
import type { UiLifetimeControl, UiLifetimeOptions } from '@uninterface/uninterface'

export declare function createUiLifetimeControl(
  options?: UiLifetimeOptions,
): UiLifetimeControl
```

### Parameters

| Parameter | Type | Meaning |
| --- | --- | --- |
| `options` | [`UiLifetimeOptions`](../types/UiLifetimeOptions.md) | Optional initial activity, parent and participant error reporter. Defaults to an active, independent owner. |

### Returns

| Return value | Meaning |
| --- | --- |
| [`UiLifetimeControl`](../types/UiLifetimeControl.md) | A fresh owner with read-only state, a stable lifetime binding and synchronous commands. |

## Usage

```ts
const page = createUiLifetimeControl()
const search = createUiLifetimeControl({
  parent: page.bindings.lifetime,
  active: false,
})
search.activate()
page.deactivate() // Search remains requested but is inactive.
page.activate() // Both resume.
search.dispose() // The page remains active.
page.dispose()
```

Pass the binding to a [participating control](../types/UiLifetimeParticipation.md)
at construction or call its [attach method](../types/UiLifetimeBinding.md).
Confirm navigation or close decisions before calling the owner. Core propagates
activity and cancellation independently of the rendered view. Check that a
child requested inactive stays inactive across parent switches and ending
the parent also ends every surviving child.

See [retaining an editing session](../../guides/lifetimes.md) and the
[lifetime contract](../../contracts/lifetime.md).
