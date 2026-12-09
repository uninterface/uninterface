# UiExpansionControl

Owns keyed expansion independently of view mounting, layout and backend. Create it with [`createUiExpansionControl`](../functions/createUiExpansionControl.md).

## API

### Import

```ts
import type { UiExpansionControl } from '@uninterface/uninterface'
```

### Declaration

```ts
import type {
  UiCollapsibleBinding,
  UiDrawerBinding,
  UiExpansionMode,
  UiExpansionState,
} from '@uninterface/uninterface'

export interface UiExpansionControl {
  readonly state: UiExpansionState
  readonly bindings: {
    readonly collapsible: (key: string) => UiCollapsibleBinding
    readonly drawer: (key: string) => UiDrawerBinding
  }
  expand(key: string): boolean
  collapse(key: string): boolean
  toggle(key: string): boolean
  setExpanded(keys: readonly string[]): boolean
  setMode(mode: UiExpansionMode, expandedKeys?: readonly string[]): boolean
  dispose(): void
}
```

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `state` | [`UiExpansionState`](UiExpansionState.md) | Read-only. Stable read-only reactive observations |
| `bindings.collapsible` | `(key: string) =>` [`UiCollapsibleBinding`](UiCollapsibleBinding.md) | Stable target-specific binding per key |
| `bindings.drawer` | `(key: string) =>` [`UiDrawerBinding`](UiDrawerBinding.md) | Stable drawer-panel binding per key; shares expansion with collapsibles |
| `expand` | `(key: string) => boolean` | Open a key, replacing other keys in single mode |
| `collapse` | `(key: string) => boolean` | Close a key |
| `toggle` | `(key: string) => boolean` | Request the opposite current state |
| `setExpanded` | `(keys: readonly string[]) => boolean` | Replace expanded keys after validating the current policy |
| `setMode` | `(mode:` [`UiExpansionMode`](UiExpansionMode.md)`, expandedKeys?: readonly string[]) => boolean` | Atomically change policy and optionally replace expanded keys |
| `dispose` | `() => void` | Idempotently close all keys and invalidate future mutation |
| `bindings` | `{ readonly collapsible: (key: string) =>` [`UiCollapsibleBinding`](UiCollapsibleBinding.md)`; readonly drawer: (key: string) =>` [`UiDrawerBinding`](UiDrawerBinding.md)`; }` | Read-only. Produce stable collapsible and drawer bindings for keyed regions. |

## Usage

Mutations return whether state changed. Invalid keys, duplicates and single-mode overflow throw before mutation. Mode changes retain existing keys unless the second argument is supplied. Switching a multi-open state to single mode therefore requires an explicit retained set, for example setMode('single', ['billing']); no arbitrary panel is selected silently.

Multiple views may share a binding. Removing a view does not erase expanded state. setExpanded can deliberately forget keys no longer relevant to the business task. No DOM registration or global group exists. A disposed control rejects imperative mutations and binding requests for new keys; cached binding lookups remain valid, and previously obtained bindings remain inert, disabled and collapsed. View teardown does not dispose an externally owned control. The business owner calls dispose at the end of its chosen lifetime.

Bindings coordinate state, not visual adjacency or cross-panel keyboard navigation. Local disabled prevents user toggling but does not veto automatic collapse or programmatic changes. There is no dirty-form inference, async guard protocol or exactly-one-open policy. Backends consume each view's resolved state and preserve the owner's decision.

Verify single/multiple behavior, explicit mode narrowing, stable binding identity, independent owners, unmount/remount retention and stale requests after disposal. See [panels](../../guides/panels.md).
