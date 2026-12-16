# UiExpansionOptions

Options accepted by createUiExpansionControl.

## API

### Import

```ts
import type { UiExpansionOptions } from '@uninterface/uninterface'
```

### Declaration

```ts
import type { UiExpansionMode } from '@uninterface/uninterface'

import type { UiExpansionControl, UiLifetimeParticipation } from '@uninterface/uninterface'

export type UiExpansionOptions = UiLifetimeParticipation<UiExpansionControl> & {
  mode?: UiExpansionMode
  initialExpanded?: readonly string[]
}
```

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `mode` | [`UiExpansionMode`](UiExpansionMode.md) | Optional. Choose the supported number of simultaneously expanded keys. |
| `initialExpanded` | `readonly string[]` | Optional. Keys expanded at creation. |
| `lifetime` | [`UiLifetimeBinding`](UiLifetimeBinding.md) | Read-only. Optional activity owner for automatic disposal. |
| `lifetimePolicy` | [`UiLifetimeParticipation`](UiLifetimeParticipation.md) policy | Read-only. Optional custom callbacks. Requires a binding. |

## Usage

Defaults are single mode and no expanded keys. Keys must be unique, nonempty strings. Single mode rejects more than one initial key. Inputs are copied; mutating the original array does not update the control. Keys may exist before any view is mounted and are not DOM IDs.

Core validates the initial state before returning a control; backends have no role in construction. Verify invalid configuration, caller-array isolation and initialization before views mount. See [createUiExpansionControl](../functions/createUiExpansionControl.md).
