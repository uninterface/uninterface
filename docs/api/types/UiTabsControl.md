# UiTabsControl

Factory-created owner returned by createUiTabsControl. It exposes read-only `state: UiTabsState`, `bindings.tabs: UiTabsBinding`, `bindings.panel(key): UiTabPanelBinding`, `select(key): boolean` and idempotent `dispose(): void`. Panel bindings are cached by key. The owner keeps the control alive for the intended composition lifetime and disposes it explicitly; a view does not own external controls. Owner selection can target a disabled trigger, but must agree with rendered declarations by the next Vue render. Disposal freezes the selected display and disables activation; owner select/new panel-binding operations then throw. Verify changes propagate without a second selection owner, and unmounting a view preserves selection.

## API

### Import

```ts
import type { UiTabsControl } from '@uninterface/uninterface'
```

### Declaration

```ts
import type {
  UiTabPanelBinding,
  UiTabsBinding,
  UiTabsState,
} from '@uninterface/uninterface'

export interface UiTabsControl {
  readonly state: UiTabsState
  readonly bindings: {
    readonly tabs: UiTabsBinding
    readonly panel: (key: string) => UiTabPanelBinding
  }
  select(key: string): boolean
  dispose(): void
}
```

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `state` | [`UiTabsState`](UiTabsState.md) | Read-only. Read the confirmed selection and disposal state. |
| `bindings` | `{ readonly tabs:` [`UiTabsBinding`](UiTabsBinding.md)`; readonly panel: (key: string) =>` [`UiTabPanelBinding`](UiTabPanelBinding.md)`; }` | Read-only. Borrow the tabs binding or create a panel binding for a key. |
| `select` | `(key: string) => boolean` | Request selection of a tab key and report whether it changed. |
| `dispose` | `() => void` | End the tab session. |

## Usage

See [createUiTabsControl](../functions/createUiTabsControl.md) and the [panels guide](../../guides/panels.md).
