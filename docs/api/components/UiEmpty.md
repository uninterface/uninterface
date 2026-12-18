# UiEmpty

Presents an empty state in a table, list, card, panel or other business composition.

## API

### Import

```ts
import { UiEmpty } from '@uninterface/uninterface'
```

### Props

| Prop | Type | Default | Meaning |
| --- | --- | --- | --- |
| `cause` | [`UiEmptyCause`](../types/UiEmptyCause.md) | `'no-data'` | Selects the localized default. No-data uses “No items.”, no-match uses “No matching items.”, and error uses “Items could not be loaded.” in English. |
| `zOrder` | [`UiZOrder`](../types/UiZOrder.md) | Omitted | Outward stacking identity. [Stacking](#stacking) |

### Slots

| Slot | Slot props | Use and fallback |
| --- | --- | --- |
| `default` | None | Optional message/content; absent or directly empty output falls back to the localized label for the cause. |
| `icon` | None | Optional artwork; no illustration is requested by default |
| `actions` | None | Optional ordinary buttons or business actions |

### Events

None.

### Native listeners

| Listener or mode | Target | Behavior |
| --- | --- | --- |
| Supported DOM observations | Passive empty surface | Ordinary root listeners address the passive empty surface. Buttons and links in the actions slot have their own event targets. The cause adds no focus target or live announcement. |

### Strategies

None.

## Usage

```vue
<UiEmpty>No invoices match your search.</UiEmpty>
```

The caller supplies the cause and decides when to render the empty surface.

Attributes target the backend root. Slots preserve ordinary Vue content and interaction; child-component internals remain opaque. Localize business messages yourself. All three labels are available in English, Simplified Chinese, Traditional Chinese and Arabic.

An HTML `title` remains advisory text on the root. Use the default slot for visible message content, the icon slot for artwork, and the actions slot for buttons. Toolkit-only content and action attributes are ignored.

## Responsibility and verification

Requires `empty.v1`. Core supplies localized fallback text; the backend supplies presentation and compatible native empty-state integration. UiEmpty does not fetch, infer search/filter state, clear filters, block interaction, change focus or create a live announcement. The containing component owns visibility, allocation and any announcement. There is no compulsory illustration, title, action, fixed height or enclosing frame.

[`UiTable`](UiTable.md), [`UiList`](UiList.md) and [`UiCollectionView`](UiCollectionView.md) render this presentation for successful empty results and failed main reads. Their `#empty` slots receive the cause and replace the whole empty content. Tables place it in the native empty area or a body row spanning the columns; lists/cards place it in their collection region.

UiTree uses the same default and `#empty` replacement for a successfully loaded empty root. The visible empty content stays passive, and root-loading announcements use a separate tree-owned status node. An empty lazy branch displays as a leaf.

Verify fallback and custom content, locale changes, optional artwork, independent action activation, no default tab stop/live region, and empty/loading/error transitions. Check actual wrapping, dark mode, RTL and containment on the selected backend. See [empty-state guidance](../../guides/empty-states.md).

## Stacking

`zOrder?: UiZOrder` requests outward stacking. See [dynamic stacking](../../guides/dynamic-z-order.md) for identity, scope, lifetime, backend rendering obligations and overlap checks.
