# UiEntry

Describes one keyed occurrence in an entry tree. See the [entry contract](../../contracts/entries.md) for all properties and invariants.

## API

### Import

```ts
import type { UiEntry } from '@uninterface/uninterface'
```

### Declaration

```ts
import type {
  UiEntrySource,
  UiTextSource,
  UiThemeColor,
} from '@uninterface/uninterface'
import type { UiIconName } from '@uninterface/uninterface/icons'
import type { VNodeChild } from 'vue'

interface EntryIdentity {
  key: string
}

interface EntryDescription extends EntryIdentity {
  label: UiTextSource
  description?: UiTextSource
  render?: () => VNodeChild
  icon?: {
    name: UiIconName
    tone?: UiThemeColor
  }
}

export type UiEntry<P = unknown> =
  | (EntryDescription & {
      kind?: 'item'
      color?: UiThemeColor
      disabled?: boolean
      shortcut?: UiTextSource
      href?: string
      payload?: P
    })
  | (EntryDescription & {
      kind: 'submenu'
      disabled?: boolean
      children: UiEntrySource<P>
    })
  | (EntryDescription & {
      kind: 'group'
      entries: readonly UiEntry<P>[]
    })
  | (EntryIdentity & {
      kind: 'separator'
    })
```

### Type parameters

| Type parameter | Meaning |
| --- | --- |
| `P` | Application payload carried by entries. Defaults to `unknown`. |

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `key` | `string` | Stable key unique across the entry tree. |
| `kind` | `'item' \| 'submenu' \| 'group' \| 'separator'` | Entry role. Omission selects an ordinary item. |
| `label` | [`UiTextSource`](UiTextSource.md) | Nonempty accessible and visible text for items, submenus and groups. |
| `description` | [`UiTextSource`](UiTextSource.md) | Optional. Supplemental text for items, submenus and groups. |
| `render` | `() => VNodeChild` | Optional rich content for items, submenus and groups. Keep the text label as fallback. |
| `icon` | `{ name:` [`UiIconName`](UiIconName.md)`; tone?:` [`UiThemeColor`](UiThemeColor.md)`; }` | Optional. Semantic icon and optional color for an item, submenu or group. |
| `color` | [`UiThemeColor`](UiThemeColor.md) | Optional item role. [`UiSegmentedSelect`](../components/UiSegmentedSelect.md) uses it as the segment color, defaulting to `primary`. Other entry consumers ignore it. |
| `disabled` | `boolean` | Optional. Makes an item or submenu unavailable for activation. |
| `shortcut` | [`UiTextSource`](UiTextSource.md) | Optional. Display text for an item's shortcut. |
| `href` | `string` | Optional native destination for an item. |
| `payload` | `P` | Optional. Application-owned item data available to presentation slots. |
| `children` | [`UiEntrySource`](UiEntrySource.md)`<P>` | Entry source for a submenu's child branch. |
| `entries` | `readonly` [`UiEntry`](UiEntry.md)`<P>[]` | Inline entries belonging to a group. |

## Usage

```ts
const entries: UiEntry[] = [
  { key: 'refresh', label: 'Refresh', description: 'Reload current results' },
  { kind: 'separator', key: 'divider' },
  { kind: 'group', key: 'columns', label: 'Columns', entries: [
    { key: 'name', label: 'Name' },
  ] },
  { kind: 'submenu', key: 'more', label: 'More', children: async () => [
    { key: 'archive', label: 'Archive', disabled: true },
  ] },
]
```

Applications can map activation keys to destinations. Selection rules and selected keys belong to the entry control.

Implementation must reject invalid structure and duplicate keys, keep disabled items ineligible for activation, and preserve accessible names. Verify the same entry definition can participate in different selection scopes without changing its structure.

[`UiMenu`](../components/UiMenu.md) and [`UiNavMenu`](../components/UiNavMenu.md) resolve semantic icon names through the application catalogue automatically. An item in `UiEntry<P>` may also carry `payload?: P`, supplied by the application. [`UiSelect`](../components/UiSelect.md#custom-option-and-selected-value-content) exposes it through its presentation slots. The entry key still identifies the choice, and the label supplies its text. See [`UiIcon`](../components/UiIcon.md).

`label`, `description` and item `shortcut` accept [`UiTextSource`](UiTextSource.md). Labels must resolve to nonempty text. Entry-control reads retain these sources; menu/select/choice/navigation projections resolve them reactively, including retained descriptions. Menu entry and icon slots receive resolved strings. Locale changes do not reload entries or change selected keys. See [text sources](../../guides/text-sources.md) for author obligations and acceptance checks.
