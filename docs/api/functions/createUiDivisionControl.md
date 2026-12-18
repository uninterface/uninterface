# createUiDivisionControl

Keep a panel's share when other direct children appear, disappear or change order in [`UiLayout`](../components/UiLayout.md).

## API

### Import

```ts
import { createUiDivisionControl } from '@uninterface/uninterface'
```

### Declaration

```ts
import type { UiLifetimeParticipation, UiDivisionControl } from '@uninterface/uninterface'

export declare function createUiDivisionControl(options?: UiLifetimeParticipation<UiDivisionControl>): UiDivisionControl
```

### Parameters

| Parameter | Type | Meaning |
| --- | --- | --- |
| `options` | [`UiLifetimeParticipation`](../types/UiLifetimeParticipation.md)`<`[`UiDivisionControl`](../types/UiDivisionControl.md)`>` | Optional lifetime and custom handlers. |

### Returns

| Return value | Meaning |
| --- | --- |
| [`UiDivisionControl`](../types/UiDivisionControl.md) | A new business-owned control with no overrides. Call `set` before mounting to supply an initial override. |

## Usage

An optional [lifetime binding](../types/UiLifetimeBinding.md) coordinates
disposal. Supply custom [lifetime policies](../types/UiLifetimeParticipation.md)
only with a binding. Deactivation preserves the session by default. Disposing
the control independently detaches it.

[Allocate changing panels](../../guides/responsive-layouts.md#allocate-changing-panels) shows how to share space while keeping an editor mounted. Give independent workspaces separate controls. When sharing one deliberately, a command affects that key in every borrowing layout. Each occurrence retains its own fallback. A view can unmount without clearing overrides. Dispose the control when its owner finishes using it.
