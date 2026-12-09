# UiTabsState

Read-only reactive observations: `selectedKey: string` and `disposed: boolean`. The selected key determines both selected tab and displayed panel. Keyboard focus is separate and backend-owned. Read properties reactively rather than destructuring their current primitive values. Disposal preserves selectedKey while freezing interactions. Verify programmatic selection updates panels and the tab bar together.

## API

### Import

```ts
import type { UiTabsState } from '@uninterface/uninterface'
```

### Declaration

```ts
export interface UiTabsState {
  readonly selectedKey: string
  readonly disposed: boolean
}
```

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `selectedKey` | `string` | Read-only. Confirmed selected tab key. |
| `disposed` | `boolean` | Read-only. Whether the owner has ended the tab session. |

## Usage

See [createUiTabsControl](../functions/createUiTabsControl.md) and the [panels guide](../../guides/panels.md).
