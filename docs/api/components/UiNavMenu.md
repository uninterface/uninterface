# UiNavMenu

Presents navigation entries and their confirmed current state. Supply a nonempty `aria-label` and select a backend that supports `navigation.menu.v2`.

## API

### Import

```ts
import { UiNavMenu } from '@uninterface/uninterface'
```

### Props

| Prop | Type | Default | Meaning |
| --- | --- | --- | --- |
| `binding` | [`UiNavMenuBinding`](../types/UiNavMenuBinding.md) | Omitted | Navigation owner supplying the confirmed location and destination requests. Use binding or control. |
| `control` | [`UiEntryControl`](../types/UiEntryControl.md)`<unknown>` | Omitted | Entry control for manual navigation. Use control or binding. |
| `modelValue` | `string` | Omitted | Confirmed current key in manual mode. The parent accepts activation through the activate event. |
| `ariaLabel` | `string` | Required | Nonempty accessible name for the navigation surface. |
| `presentation` | `'horizontal' \| 'vertical-tree' \| 'vertical-popup' \| 'icon-popup'` | `'horizontal'` | Selects the navigation arrangement. |
| `width` | `'content' \| 'full'` | Backend presentation default | Requests full allocation or content width where supported. |
| `expandedKeys` | `readonly string[]` | Local expansion | Controlled expanded keys for persistent tree presentation. [Expansion event](#events) |
| `zOrder` | [`UiZOrder`](../types/UiZOrder.md) | Omitted | Outward stacking identity. [Stacking](../../guides/dynamic-z-order.md) |

### Slots

| Slot | Slot props | Use and fallback |
| --- | --- | --- |
| `entry` | `{ entry: Exclude<`[`UiEntryViewNode`](../backend/navigation.md#uientryviewnode)`['entry'], { kind: 'separator'; }>; }` | Replaces the label content for a rendered entry. Uses its data label by default. |
| `icon` | `{ entry: Exclude<`[`UiEntryViewNode`](../backend/navigation.md#uientryviewnode)`['entry'], { kind: 'separator'; }>; icon?: unknown; }` | Supplies custom entry artwork. Omission uses the entry or presentation default icon. |
| `end` | `{ entry: Exclude<`[`UiEntryViewNode`](../backend/navigation.md#uientryviewnode)`['entry'], { kind: 'group' \| 'separator' \| 'submenu'; }>; }` | Adds passive content at the logical end of a vertical-tree leaf row, including nested leaves. Empty output omits it for that row. Requires navigation.menu.end.v1. |

### Events

| Event | Arguments | When it fires |
| --- | --- | --- |
| `activate` | `(key: string)` | Requests manual navigation for an available ordinary item. The parent confirms current location. Bound mode uses the navigation binding. |
| `update:expandedKeys` | `(keys: readonly string[])` | Requests persistent tree expansion after disclosure or automatic current-path reveal. The supplied keys determine which transitions take effect. Use `v-model:expanded-keys`. |
| `load-error` | `(error: Error, context:` [`UiBranchLoadErrorContext`](../types/UiBranchLoadErrorContext.md)`)` | Reports each current failed load or refresh of the attached source, including programmatic operations. [`UiBranchLoadErrorContext`](../types/UiBranchLoadErrorContext.md) carries the parent key when a branch failed. The root context is empty. [Owner observation](../../guides/loading.md#handle-failed-source-attempts) Reopening or re-expanding a failed eligible branch retries it. A new controlled expansion takes effect when the supplied model accepts it. Root recovery uses the entry control's `refresh()`. |

### Native listeners

| Listener or mode | Target | Behavior |
| --- | --- | --- |
| Supported DOM observations | Navigation surface | Root listeners address the navigation surface. Floating branches can have separate DOM ancestry. Use the menu’s component events and bindings for activation and disclosure. |

### Strategies

None.

### Template refs

| Method | Signature | Behavior |
| --- | --- | --- |
| `ownsTarget` | `ownsTarget(target: Node \| null): boolean` | Checks whether the mounted navigation surface or its registered popup surfaces contain the target. Use it for responsive focus handoff. |

## Usage

```vue
<UiNavMenu :binding="navigation.bindings.navMenu"
  presentation="vertical-tree" width="full" aria-label="Travel navigation" />
```

See [Props](#props) for manual and bound navigation and presentation options.

`activate(key)` belongs to manual mode only. Bound mode rejects a competing activation handler. Requests never assign current optimistically. Activation closes floating submenu sessions; persistent hierarchy expansion remains view-owned.

Persistent hierarchies reveal resolved current ancestry, preserving manual collapse between reveal events. Flyouts stay closed on external current changes. Each mounted view owns independent expansion unless its model is supplied externally. Components borrow controls/bindings.

`entry({entry})` and `icon({entry, icon})` slots apply at every depth. Root icon omissions receive neutral menu-item artwork in icon-popup; the requested mode stays unchanged. The source entry remains unmodified. Rail labels appear on pointer hover and keyboard focus; Escape dismisses the hint. Opening a branch dismisses its hint and suppresses it while the branch is open. Declared leading icons remain visible. Selection/check scopes and shortcut hints are ignored without mutating the entry source.

The default icon box for root entries in `icon-popup` follows the
[`navigation-rail-icon-size` theme measurement](../../guides/theme-measurements.md).
Explicit sizes on custom slot artwork remain available.

`end({ entry })` adds passive content at the logical end of each
`vertical-tree` leaf row, including nested leaves. The slot receives a
resolved leaf entry, with the same key and label as `entry`. Use compact,
single-line content such as a plain count or short status. Uninterface sets
no width limit for the slot. Keep the content short in every supported
locale since it shares the row with the label. The content belongs to the
same navigation target and contributes to its accessible description. Return
empty content to omit it for a row. Keep links, buttons and other interactive
content outside the slot.
The slot requires `navigation.menu.end.v1` while `vertical-tree` is active.

Plain text in the `entry` and `end` slots uses the same default row
typography. To style either slot independently, bind
[`uiTextStyle`](../functions/uiTextStyle.md) to an element supplied by that slot.

Use a [named note](https://www.w3.org/TR/wai-aria-1.2/#note) when a short
visible count needs a fuller description.

```vue
<template #end="{ entry }">
  <span
    v-if="unreadCounts.get(entry.key)"
    role="note"
    :aria-label="t('unreadCount', { count: unreadCounts.get(entry.key) })"
  >
    {{ unreadCounts.get(entry.key) }}
  </span>
</template>
```

A template ref exposes `ownsTarget(target: Node | null): boolean`. It checks the current menu surface and its registered popup surfaces, including ones rendered outside the menu's DOM tree. [useUiResponsiveNavigationSwitch](../functions/useUiResponsiveNavigationSwitch.md) uses it to detect outgoing navigation focus. It does not change focus or open a branch.

Hrefs retain ordinary browser link operations, including modified clicks. Key-only destinations are operable controls. Disabled items cannot navigate. Manual href consumers remain responsible for coordinating browser navigation; a bound driver intercepts ordinary clicks synchronously.

Backends own markup, keyboard pattern, native treatment, overlays, motion and focus. vertical-tree is a visual hierarchy, not a required ARIA tree widget. Drawer hosting and a hamburger trigger are outside this component. Drawer-specific navigation orchestration belongs to [createUiNavigationDrawerControl](../functions/createUiNavigationDrawerControl.md), which composes this menu with UiDrawer. UiNavbar remains always-visible and wrapping. The application chooses responsive presentation using environment information.

Verify all three levels, icons, exact current and ancestor treatment, ignored command metadata, independent expansion, lazy retry, refused navigation and cleanup. Browser acceptance must additionally check caret geometry, RTL, mobile placement, transitions and focus return without stealing deliberate application focus. See the [navigation menu guide](../../guides/navigation-menus.md).

Vertical roots and every persistent tree level reserve a stable leading icon column, including levels without artwork. Child labels advance beyond parent labels regardless of icons. Independent floating submenu surfaces retain per-surface icon columns; horizontal roots retain per-item icon/label spacing. Authors supply no placeholders or spacing. See the [navigation menu guide](../../guides/navigation-menus.md#presentation).

Labelled vertical presentations align root icons in a shared leading column. Icon rails center root icons in compact targets whose dimensions follow the backend theme. Mode changes close floating sessions, retain persistent expansion and keep focus on a surviving entry or ancestor. Allocation changes animate when motion is allowed. Unmounting starts a new view session and business-controlled expandedKeys remains authoritative.

Labelled side navigation (`vertical-tree` and `vertical-popup`) has zero outer
inline padding. Supply any shared sidebar inset through its host, such as
[`UiContent`](UiContent.md). Use `width="full"` to span the offered width. Root
row targets and current highlights reach the menu's inner edges. The backend
owns padding inside each row and indentation for nested entries.
`width="content"` requests intrinsic sizing, capped by the parent offer.
See the backend's navigation guide for the default width of each presentation.
The width applies to the root surface. Horizontal entries retain their own
sizes, icon rails retain compact targets, and floating submenus size
independently. An explicit width requires `navigation.menu.width.v1`.

Root navigation supplies a themed boundary toward adjacent content. UiNavbar adopts horizontal menu separation; an explicitly designated UiRegionLayout navigationRegion can adopt the full adjoining edge. Unrelated or nested regions do not suppress it. Boundary dimensions, glyph sizes and native treatments remain backend-owned.

## Stacking

`zOrder?: UiZOrder` requests outward stacking. See [dynamic stacking](../../guides/dynamic-z-order.md) for identity, scope, lifetime, backend rendering obligations and overlap checks.
