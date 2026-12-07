# UiCollectionField

A logical business-field declaration inside [UiCollectionView](UiCollectionView.md), not an independent visible editor. Import from `@uninterface/uninterface`.

## API

### Props

| Prop | Type | Default | Meaning |
| --- | --- | --- | --- |
| `zOrder` | `UiZOrder` | Omitted | Outward stacking identity. [Stacking](../../guides/dynamic-z-order.md) |
| `fieldKey` | `string` | Required | Stable, nonempty key unique in this collection. |
| `label` | `string` | Required | Localized table heading and card field label. |
| `role` | `'title'` | Omitted | Identifies the single card title field. A title field cannot also specify cardPlacement. |
| `cardPlacement` | `'body' \| 'header-end' \| 'leading' \| 'media' \| 'overlay-end'` | `'body'` | Defines the field’s position on record cards. See [card placements](#card-placements). |
| `cardPlacementOrder` | `number` | After explicit priorities | Finite priority within a card placement. Unspecified priorities follow explicit ones. |
| `sortBy` | `S` | Omitted | Associates the table field with an allowed source sort key. |
| `filterBy` | `Extract<keyof F, string>` | Omitted | Associates the table field with a business filter key. |
| `filterActive` | `boolean` | `false` | Supplies the applied state for the filter affordance. |
| `preferredWidth` | `number \| string` | `12em` in table mode | Starting table column width. Accepts a positive pixel number, a positive `px`, `rem` or `em` length, or [`content`](../../guides/table-columns.md#content-sized-columns) to measure rendered content. |
| `minWidth` | `number \| string` | `3em` in table mode | Minimum table column width, including cell padding. Accepts the same lengths and `content` as `preferredWidth`. |
| `spring` | `boolean` | `true` in table mode | Lets the table column grow or shrink with the available width. A nonempty table requires at least one spring column. |
| `resizable` | `boolean` | `true` in table mode | Allows manual table boundary resizing when both adjoining columns permit it. |
| `align` | `'left' \| 'center' \| 'right'` | Backend alignment in table mode | Physical alignment of the table heading and cell content. |

### Slots

| Slot | Slot props | Use and fallback |
| --- | --- | --- |
| `default` | [`UiListSlotProps<T>`](../types/UiListSlotProps.md) | Renders the table cell and supplies default card field content. |
| `card` | [`UiListSlotProps<T>`](../types/UiListSlotProps.md) | Overrides rendering only on record cards. |
| `summary` | [`UiCollectionSummaryContext<T, D>`](../types/UiCollectionSummaryContext.md) | Renders a business-owned summary value. The declaration activates the owning summary. |
| `filter` | `{ filters: Readonly<F>; setFilters(filters: Readonly<F>): Promise<boolean>; close(): Promise<boolean>; }` | Supplies the business editor in the table-column filter popup. Card fields have no column popup. |

### Events

None.

### Native listeners

None. This declaration has no native listener target. Attach observations to the rendered host or authored slot content.

### Strategies

None.

### Card placements

| Value | Card treatment |
| --- | --- |
| `body` (default) | Label/value details |
| `header-end` | Indicators at the header's trailing edge |
| `leading` | Icon/avatar content before the title |
| `media` | Media region above body details |
| `overlay-end` | Group over the media's upper trailing corner; without media, a reserved header-end indicator group |

## Usage

A title field’s label remains the table column heading and is omitted in the card title. Cards without a title field can still display selection, indicators and details.

Table sizing, alignment, sorting and filtering follow [UiTableColumn](UiTableColumn.md). The separate filter section can reuse the same business editor and query as the column filter. For direct typed declarations use Vue’s `@vue-generic` annotation.

Only body fields render their field labels visibly. Other values must communicate their meaning through their content; name meaningful standalone icons accessibly. Overlay groups must remain concise and must not cover essential image content. Backends own wrapping and spacing. Overlay fallback reserves header space so indicators cannot cover selection/title controls.

`cardPlacementOrder?: number` (Vue `card-placement-order`) orders values **within their placement**. Explicit finite numbers sort ascending; omitted values follow explicit ones in declaration order; ties retain declaration order. Table columns always follow declaration order. Empty slot output (comments, whitespace, empty fragments) omits the card value and its label/position. Component internals remain opaque: a rendered component that privately produces no output still occupies its declared position.

Core registers fields synchronously and preserves keyed identity on declaration reorder; backend views render grouped values. Verify distinct table/card ordering, conditional fields, duplicate/changed-key rejection, title label omission, card overrides and empty values. Moving between placements or switching table/card trees may remount local editors; business-owned draft controls remain the appropriate state owner.

## Stacking

`zOrder?: UiZOrder` describes outward stacking. The declaration host projects this identity onto the rendered column cells or collection field targets. See [dynamic stacking](../../guides/dynamic-z-order.md) for scope, lifetime, pending refs and observable overlap checks. Core owns order; the backend owns rendering targets.

## Summary slot

Optional #summary receives UiCollectionSummaryContext<T, D>: records(), scope, coverage, status, label and provided. The component's fourth generic D types summaryData; explicitly annotate direct declarations for typed payloads. The business slot selects the operation and formatting. Presence activates its owning collection/table summary. No item context, selection or editing operation is supplied. Field/column identity and alignment coordinate presentation. See [summary ownership, examples and checks](../../guides/collection-summaries.md).
