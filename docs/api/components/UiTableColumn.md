# UiTableColumn

`UiTableColumn` declares one business column inside UiTable. It does not render a cell wrapper or require an accessor.

## API

### Import

```ts
import { UiTableColumn } from '@uninterface/uninterface'
```

### Props

| Prop | Type | Default | Meaning |
| --- | --- | --- | --- |
| `binding` | [`UiTableColumnBinding`](../types/UiTableColumnBinding.md)`<T, F, S>` | Omitted | An existing column definition. |
| `columnKey` | `string` | Required when defining a column | Stable, nonempty column key in definition mode. |
| `label` | `string` | Omitted | Localized column heading. Required when defining a column unless the label slot supplies a meaningful heading. |
| `sortBy` | `S` | Omitted | Associates the column with an allowed source sort key. |
| `filterBy` | `Extract<keyof F, string>` | Omitted | Associates the column with a business filter key. |
| `filterActive` | `boolean` | `false` | Supplies the applied state of the filter affordance. |
| `preferredWidth` | `number \| string` | `12em` | Starting width in definition mode. Accepts a positive pixel number, a positive `px`, `rem` or `em` length, or [`content`](../../guides/table-columns.md#content-sized-columns) to measure rendered content. |
| `minWidth` | `number \| string` | `3em` | Minimum width in definition mode, including cell padding. Accepts the same lengths and `content` as `preferredWidth`. |
| `spring` | `boolean` | `true` | Lets the column grow or shrink with the available width. A nonempty table requires at least one spring column. |
| `resizable` | `boolean` | `true` | Allows manual boundary resizing when both adjoining columns permit it. |
| `align` | `'left' \| 'center' \| 'right'` | Backend alignment | Physical alignment of the heading and cell content. |
| `zOrder` | [`UiZOrder`](../types/UiZOrder.md) | Omitted | Outward stacking identity. [Stacking](../../guides/dynamic-z-order.md) |

> **Column definition.** Supply either `binding` or the local definition props from `columnKey` through `align`. `zOrder` also applies to a bound column.

### Slots

| Slot | Slot props | Use and fallback |
| --- | --- | --- |
| `default` | [`UiListSlotProps<T>`](../types/UiListSlotProps.md) | Renders the cell for an accepted item. |
| `summary` | [`UiCollectionSummaryContext<T, D>`](../types/UiCollectionSummaryContext.md) | Renders a business-owned summary value. The declaration activates the owning summary. |
| `label` | None | Replaces plain heading content. Supply a meaningful noninteractive label. |
| `filter` | `{ filters: Readonly<F>; setFilters: (filters: Readonly<F>) => Promise<boolean>; close(): Promise<boolean>; }` | Supplies business content inside the column filter popup. |

### Events

None.

### Native listeners

None. This declaration has no native listener target. Attach observations to the rendered host or authored slot content.

### Strategies

None.

## Usage

Supply either `binding: UiTableColumnBinding<T, F, S>` or definition props: required nonempty `columnKey`, `label` (unless a meaningful `label` slot is provided), optional `sortBy: S`, `filterBy: Extract<keyof F, string>` and `filterActive: boolean`. Binding and definition props are mutually exclusive. Keys are unique and stable within the table; changing identity requires keyed remount. Foreign bindings reject.

The backend opens the filter slot in an anchored popup. Business code owns the editor and its apply or debounce policy and supplies applied state through `filterActive`. `close()` dismisses the popup without changing filters, as do outside interaction, Escape and trigger dismissal. Filter content mounts when open. Keep drafts in a business owner if they must survive closing. `filterBy` associates a business key with the column.

Bound declarations infer types from their producer. Direct declarations need an explicit Vue annotation such as `<!-- @vue-generic {Order, Filters, Sort} -->`; a parent table's generics do not flow implicitly to independently declared children. [createUiTableColumnBinding](../functions/createUiTableColumnBinding.md) supports arbitrary business columns.

Core registers declarations synchronously before the backend surface, including SSR. Business component internals remain opaque. Async/Suspense or teleported declarations are unsupported. Labels/query associations may update without replacing cell editors.

Verify typed slot access rejects missing item fields and `value`, duplicate keys fail, reusable/conditional columns preserve order through SSR/hydration, and reorder retains local input drafts. See [column decisions](../../contracts/list-view-decisions.md).

The [sizing props](#props) have the same effective defaults when omitted from a column binding. See the [sizing and alignment guide](../../guides/table-columns.md) for the fallback when columns cannot fit and for backend-specific reorder limits. Verify that alignment and width updates preserve drafts and issue no source reads.

For content-sized action columns, set both widths to `content` and `spring` to `false` so manual resizing cannot clip the buttons. See [content sizing](../../guides/table-columns.md#content-sized-columns) for measurement and fallback behavior.

## Stacking

The declaration projects `zOrder` onto its rendered column cells. See [dynamic stacking](../../guides/dynamic-z-order.md) for registration and overlap rules.

See [column filtering](../../guides/column-filtering.md) for responsibility boundaries, synchronization and acceptance.

Source configuration controls column sort eligibility, mode and validation. See [sorting capabilities](../../guides/collection-sorting.md).

## Summary slot

The `#summary` slot receives [`UiCollectionSummaryContext`](../types/UiCollectionSummaryContext.md)`<T, D>`; the fourth generic types the caller-supplied summary data. See [collection summary contract](../../guides/collection-summaries.md) for activation, slot context, business calculation and alignment.