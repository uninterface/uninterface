# UiTableColumn

`UiTableColumn` declares one business column inside UiTable. It does not render a cell wrapper or require an accessor. Import from `@uninterface/uninterface`.

## API

### Props

| Prop | Type | Default | Meaning |
| --- | --- | --- | --- |
| `zOrder` | `UiZOrder` | Omitted | Outward stacking identity. [Stacking](../../guides/dynamic-z-order.md) |
| `binding` | `UiTableColumnBinding<T, F, S>` | Omitted | Existing column binding. Supply the sizing and other definition values through the binding or through the definition props. |
| `columnKey` | `string` | Required in definition mode | Stable, nonempty column key in definition mode. |
| `label` | `string` | Omitted | Localized column heading. Required in definition mode unless the label slot supplies a meaningful heading. |
| `sortBy` | `S` | Omitted | Associates the column with an allowed source sort key. |
| `filterBy` | `Extract<keyof F, string>` | Omitted | Associates the column with a business filter key. |
| `filterActive` | `boolean` | `false` | Supplies the applied state of the filter affordance. |
| `preferredWidth` | `number \| string` | `12em` | Starting width in definition mode. Accepts a positive pixel number, a positive `px`, `rem` or `em` length, or [`content`](../../guides/table-columns.md#content-sized-columns) to measure rendered content. |
| `minWidth` | `number \| string` | `3em` | Minimum width in definition mode, including cell padding. Accepts the same lengths and `content` as `preferredWidth`. |
| `spring` | `boolean` | `true` | Lets the column grow or shrink with the available width. A nonempty table requires at least one spring column. |
| `resizable` | `boolean` | `true` | Allows manual boundary resizing when both adjoining columns permit it. |
| `align` | `'left' \| 'center' \| 'right'` | Backend alignment | Physical alignment of the heading and cell content. |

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

`zOrder?: UiZOrder` describes outward stacking. The declaration host projects this identity onto the rendered column cells or collection field targets. See [dynamic stacking](../../guides/dynamic-z-order.md) for scope, lifetime, pending refs and observable overlap checks. Core owns order; the backend owns rendering targets.

See [column filtering](../../guides/column-filtering.md) for responsibility boundaries, synchronization and acceptance.

Declare actual source support through `UiListOptions.sorting` (`mode` and allowed `keys`). Omission means no user sorting. Column `sortBy` only offers an association whose key is allowed by that declaration. Single mode replaces the previous column; multiple mode preserves ordered clauses. Initial and programmatic queries enforce the same restrictions before requests. See [sorting capabilities](../../guides/collection-sorting.md).

## Summary slot

Optional #summary receives UiCollectionSummaryContext<T, D>: records(), scope, coverage, status, label and provided. The component's fourth generic D types summaryData; explicitly annotate direct declarations for typed payloads. The business slot selects the operation and formatting. Presence activates its owning collection/table summary. No item context, selection or editing operation is supplied. Field/column identity and alignment coordinate presentation. See [summary ownership, examples and checks](../../guides/collection-summaries.md).
