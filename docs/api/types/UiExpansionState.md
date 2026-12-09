# UiExpansionState

Read-only reactive observations of an expansion control.

## API

### Import

```ts
import type { UiExpansionState } from '@uninterface/uninterface'
```

### Declaration

```ts
import type { UiExpansionMode } from '@uninterface/uninterface'

export interface UiExpansionState {
  readonly mode: UiExpansionMode
  readonly expandedKeys: readonly string[]
  readonly disposed: boolean
}
```

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `mode` | [`UiExpansionMode`](UiExpansionMode.md) | Read-only. Current single/multiple coordination policy |
| `expandedKeys` | `readonly string[]` | Read-only. Immutable snapshot of expanded keys, preserving insertion order |
| `disposed` | `boolean` | Read-only. Whether the owner ended the control's lifetime |

## Usage

The state object is stable and its getters track reactive updates. Read through control.state or a computed value; destructuring a property captures its current value. State changes replace the internal snapshot atomically, so synchronous observers cannot see a single-mode state with multiple expanded keys. Disposal clears expandedKeys and sets disposed. Views never mutate these observations.

Verify synchronous observation of coordinated changes and rejection of writes to snapshots. See [`UiExpansionControl`](UiExpansionControl.md).
