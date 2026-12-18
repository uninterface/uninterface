# UiTabs

Presents an in-page tab bar. Content is declared separately with [`UiTabPanel`](UiTabPanel.md), and selection is coordinated through a [`UiTabsBinding`](../types/UiTabsBinding.md).

## API

### Import

```ts
import { UiTabs } from '@uninterface/uninterface'
```

### Props

| Prop | Type | Default | Meaning |
| --- | --- | --- | --- |
| `binding` | [`UiTabsBinding`](../types/UiTabsBinding.md) | Required | Required, stable selection owner and association identity |
| `ariaLabel` | `string` | Required | Required nonempty accessible name for the tablist |
| `orientation` | `'vertical' \| 'horizontal'` | `'horizontal'` | `horizontal` (default) or `vertical`; controls tab-bar arrangement and arrow keys |
| `zOrder` | [`UiZOrder`](../types/UiZOrder.md) | Omitted | Outward stacking identity. [Stacking](../../guides/dynamic-z-order.md) |

### Slots

| Slot | Slot props | Use and fallback |
| --- | --- | --- |
| `default` | None | Supplies [`UiTab`](UiTab.md) declarations for the tablist. |

### Events

None.

### Native listeners

| Listener or mode | Target | Behavior |
| --- | --- | --- |
| Supported DOM observations | Outer element around the tablist | Listeners observe DOM events that reach the outer element around the tablist. Native `select` listeners receive a DOM event at that outer element. The binding receives tab activation requests. The adapter owns tab focus and semantics. |

### Strategies

None.

## Usage

Fragments, `v-for`, and conditional tab declarations are supported. Keep the declarations direct. A reusable business component can wrap the whole tab composition. Panel contents can remain opaque and sit outside the bar in the owner’s layout.

There is no content slot, items prop, v-model, or imperative component handle. Attributes on UiTabs target its outer element; aria-label names the actual tablist. Each declaration uses a unique nonempty string value. Selected must identify a declared tab. When removing it, select its replacement in the same Vue update. Keep one panel boundary per declared value, including lazy panels; missing/duplicate associations are errors after mounting or updating. One binding supports one mounted bar. Changing its binding requires a keyed remount.

Activation is manual: arrows/Home/End move focus, while Enter/Space or pointer activation requests selection. Horizontal arrows honor rendered direction. Disabled tabs are skipped. A selected tab becoming disabled keeps its panel; owner-driven selection may reveal a disabled tab. Only accepted binding state changes the selected header and visible panel.

Core interprets declarations, validates associations and routes requests. Backends own native tab components/markup, indicators, overflow, focus and theme treatment. Strategy target `tabs`; capability `tabs.v1`. This is not route navigation or a closable workspace-tab system. See [the panels guide](../../guides/panels.md) for complete composition, control lifetime, and sizing examples.

Verify rich labels, native selected presentation, controlled denial, keyboard/RTL/vertical movement, live label updates and keyed reordering/removal. DOM tests do not establish overflow geometry or visible-focus quality; test those in a browser for each selected backend.

## Stacking

`zOrder?: UiZOrder` requests outward stacking. See [dynamic stacking](../../guides/dynamic-z-order.md) for identity, scope, lifetime, backend rendering obligations and overlap checks.
