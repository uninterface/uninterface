# createUiDivisionControl

Keep a panel's share when other direct children appear, disappear or change order in [UiLayout](../components/UiLayout.md).

## API

### Import

```ts
import { createUiDivisionControl } from '@uninterface/uninterface'
```

### Declaration

```ts
import type { UiDivisionControl } from '@uninterface/uninterface'

export declare function createUiDivisionControl(): UiDivisionControl
```

### Parameters

None.

### Returns

| Return value | Meaning |
| --- | --- |
| [`UiDivisionControl`](../types/UiDivisionControl.md) | A new business-owned control with no overrides. Call `set` before mounting to supply an initial override. |

## Usage

[Allocate changing panels](../../guides/responsive-layouts.md#allocate-changing-panels) shows how to share space while keeping an editor mounted. Give independent workspaces separate controls. When sharing one deliberately, a command affects that key in every borrowing layout. Each occurrence retains its own fallback. A view can unmount without clearing overrides. Dispose the control when its owner finishes using it.
