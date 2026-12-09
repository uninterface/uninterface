# UiTabPanelBinding

Producer-independent association consumed by UiTabPanel: value is a stable nonempty key matching a UiTab declaration. tabs must be the exact binding object supplied to the corresponding bar, not a copied object. Selection/availability have one producer; panel visibility is derived rather than independently mutable. Keep one mounted panel boundary per key. The control's bindings.panel(key) creates and caches these objects; custom producers may construct them directly. Verify tab-panel associations, retained local content and errors for duplicate/unpaired declarations.

## API

### Import

```ts
import type { UiTabPanelBinding } from '@uninterface/uninterface'
```

### Declaration

```ts
import type { UiTabsBinding } from '@uninterface/uninterface'

export interface UiTabPanelBinding {
  readonly target: 'tab-panel'
  readonly value: string
  readonly tabs: UiTabsBinding
}
```

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `target` | `'tab-panel'` | Read-only. Identifies the tab-panel contract. |
| `value` | `string` | Read-only. Key of the tab controlling this panel. |
| `tabs` | [`UiTabsBinding`](UiTabsBinding.md) | Read-only. Binding for the tab set that owns the panel. |

## Usage

See [createUiTabsControl](../functions/createUiTabsControl.md) and the [panels guide](../../guides/panels.md).
