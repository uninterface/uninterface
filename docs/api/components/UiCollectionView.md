# UiCollectionView

Presents one business collection as a table or selectable cards using shared field and action definitions.  The owner supplies a `UiListBinding<T, F, S>`, explicitly loads/disposes its control, and owns queries, pagination and editing operations. The view never creates a second data/session owner.

## API

### Import

```ts
import { UiCollectionView } from '@uninterface/uninterface'
```

### Props

| Prop | Type | Default | Meaning |
| --- | --- | --- | --- |
| `binding` | [`UiListBinding`](../types/UiListBinding.md)`<T, F, S>` | Required | List session supplying accepted rows, item context and query operations. |
| `ariaLabel` | `string` | Required | Nonempty accessible name for the collection. |
| `presentation` | `'table' \| 'cards-full-width' \| 'cards-grid'` | `'table'` | Chooses a table, full-width cards or a card grid. |
| `presentationOptions` | [`UiCollectionPresentationOptions`](../types/UiCollectionPresentationOptions.md) | Backend card-grid defaults | Card-grid width preferences. [Options](../types/UiCollectionPresentationOptions.md) |
| `actionPresentation` | `'text' \| 'icon' \| 'icon+text'` | `'text'` | Default content mode for collection actions. |
| `cardActionPlacement` | `'footer' \| 'top-end'` | `'footer'` | Positions the actions on record cards. Table actions keep their column. |
| `height` | `'content' \| 'full'` | `'content'` | Content height or a bounded full-height viewport. [Height and scrolling](../../guides/lists.md#height-and-scrolling) |
| `scroll` | `'vertical' \| 'horizontal' \| 'none' \| 'both'` | `'none'` | Permitted scroll axes. Full height automatically enables vertical scrolling. |
| `loading` | `boolean` | `false` | Adds an external loading condition to the binding’s pending state. |
| `infinite` | `boolean` | `false` | Enables automatic continuation. Requires a bounded full-height scrollport and an accumulation binding. |
| `messages` | [`UiCollectionMessages`](../types/UiCollectionMessages.md) | Application messages | Per-view continuation and completion message overrides. |
| `showSummary` | `boolean` | `false` | Shows the localized ready count. |
| `summaryScope` | [`UiCollectionSummaryScope`](../types/UiCollectionSummaryScope.md) | `'loaded'` | Rows included in the summary context. |
| `summaryLabel` | `string` | Localized “Summary” | Label for the business summary row. |
| `summaryData` | `D` | Omitted | Business summary data passed to column summary slots. |
| `summarySource` | [`UiCollectionSummarySource`](../types/UiCollectionSummarySource.md)`<T>` | Omitted | Business-supplied summary source. [Collection summaries](../../guides/collection-summaries.md) |
| `zOrder` | [`UiZOrder`](../types/UiZOrder.md) | Omitted | Outward stacking identity. [Stacking](../../guides/dynamic-z-order.md) |

### Slots

| Slot | Slot props | Use and fallback |
| --- | --- | --- |
| `default` | None | Supplies synchronous [`UiCollectionField`](UiCollectionField.md) declarations. |
| `actions` | [`UiListSlotProps<T>`](../types/UiListSlotProps.md) | Supplies per-record [`UiCollectionButton`](UiCollectionButton.md) declarations or ordinary content. |
| `empty` | [`{ cause }`](../types/UiCollectionEmptySlotProps.md) | Replaces the main empty state. The cause identifies successful emptiness or a failed main read. The localized [`UiEmpty`](UiEmpty.md) supplies the default. |
| `infinity-error` | [`{ error, retry, canRetry }`](../types/UiCollectionInfinityErrorSlotProps.md) | Replaces the failed continuation message and Retry action. Accepted rows stay visible. Omission uses a localized failure message and guarded Retry. |
| `infinity-loading` | [`{ message, loadedCount }`](../types/UiCollectionInfinitySlotProps.md) | Replaces localized message text during infinite append. Empty output uses the default wording. The backend retains its indicator and layout. |
| `infinity-complete` | [`{ message, loadedCount }`](../types/UiCollectionInfinitySlotProps.md) | Replaces completion text for an idle, nonempty, successful, non-stale infinite result with no more rows. Empty output uses localized wording. |

### Events

| Event | Arguments | When it fires |
| --- | --- | --- |
| `load-error` | `(error: Error, context:` [`UiListLoadErrorContext`](../types/UiListLoadErrorContext.md)`<F, S>)` | Reports each current failed read of the attached list. [`UiListLoadErrorContext`](../types/UiListLoadErrorContext.md) contains the placement and immutable requested query, including any failed cursor. [Recovery and ownership](../../guides/lists.md#read-failures-and-recovery) |

### Native listeners

| Listener or mode | Target | Behavior |
| --- | --- | --- |
| Ordinary root listeners | Collection surface | Observe events that reach the surface. |
| `scroll` | Collection surface | Receives native scroll events when this surface is the scrollport. Table presentation follows [`UiTable`'s listener routing](UiTable.md#native-listeners), including when the backend uses an inner viewport. |
| Record actions | Authored cell or card content | Attach interaction listeners to the element that owns the action. |

### Strategies

| Strategy | Logical target | Effect and precedence |
| --- | --- | --- |
| [Collection action strategies](UiCollectionButton.md#strategies) | Authored actions in projected records | Each action resolves at its own logical target. |
| [Card strategies](UiCard.md#strategies) | Record `card` | Record cards resolve hierarchy and presentation through [`UiCard`](UiCard.md). The summary has its own treatment. |
| [Child strategies](../../contracts/strategy.md#logical-scope-and-limits) | Authored table controls | Controls resolve at their own targets. |

## Usage

Start with the [runnable record browser](../../examples/README.md#browse-records-as-a-table-or-cards)
to see one list session and one set of fields shared by the table and card presentations.

Card grids adapt to the offered container width, including parent resizing without a viewport change. Omission or an empty `presentationOptions` uses bounded backend defaults. An explicit minimum without a maximum allows unrestricted growth. Use `useUiResponsive` in business composition to switch presentation by viewport.

`height`, `scroll`, `infinite` and `showSummary` follow [`UiList`](UiList.md). Full height requires a bounded parent, enables vertical scrolling and pins table headers. Horizontal overflow remains explicit. `infinite?: boolean` defaults to false and requires an accumulation binding with full height. It enables automatic continuation for tables and both card presentations; it does not change the source pagination kind. Continuation is triggered by scrolling, including keyboard scrolling of the named viewport; no Load more button is shown. Explicit Retry and terminal feedback remain available. Numbered-page controls belong outside this mode. See the [infinite collection example](../../guides/collection-views.md#infinite-loading-in-tables-and-cards). Table and card accessible names target the semantic table/list; scroll naming targets the actual viewport.

The view supplies the localized table actions column or the chosen card action region. Use conditions to omit unavailable actions and bindings or local disabled for temporary restrictions. Ordinary Vue keys identify repeated actions.

Fields and actions accept ordinary Vue composition, keyed loops and reusable synchronous business components. Field keys must be unique/stable; changing a binding or field key requires a deliberate keyed remount. Async/Suspense or teleported field declarations are unsupported. The table requires at least one spring field. The reserved internal column key `__collection_actions` cannot be used as a field key.

## Responsibilities and verification

Core coordinates field registration/order, card field grouping, empty-output omission, action presentation and existing control bindings. Independently implemented backend views own card/list markup, native checkboxes, selected-card treatment, indicators, media, overlays, spacing and responsiveness. The table reuses UiTable and its native backend/sizing mechanisms. Core UiCard supplies card theme/strategy behavior. No CSS is required in ordinary business declarations.

A card header is optional: core omits it when there is no selection, title, leading content, header indicator or media-less overlay fallback. Empty direct field output does not create a header; opaque component internals remain opaque. A media-only card can therefore contain just its preview and top-end actions. Top-end actions use the UiCard corner slot, anchored to the frame independently of media; keep this group concise and verify that it does not cover meaningful content.

Card selection checkboxes are inside the header. Selection also has a backend-themed outline without changing card dimensions. Disabled items retain disabled checkboxes. Clicking ordinary content does not select/activate a record. No row/card-wide click target or invented ARIA selected state is added to a generic card.

Verify one source read on initial explicit load, no reads on presentation changes, shared selected keys, disabled action restrictions, label/icon naming, deterministic placement ordering, and automatic action placement. Presentation-option and card-grid/full-width changes retain card instances; switching between table and cards replaces presentation trees. Verify that externally owned editor sessions retain their drafts across the replacement. Local editor state inside a presentation slot is not retained across that replacement: keep it in a business-owned control and guard switching if needed. Automatic inline-edit sessions, expansion/edit-mode coordination and cross-presentation focus transfer are not implemented.

See [Collection views](../../guides/collection-views.md) for examples, placement/order rules and acceptance limits.

## Loading

See [collection read states](../../guides/collection-views.md#queries-sizing-and-loading) for
masks, external loading and retained records. See [read failures and recovery](../../guides/lists.md#read-failures-and-recovery)
for the empty slot, error causes and retry.

The empty slot replaces the current presentation’s result area. Cards show continuation in their continuation area, while the table uses its continuation body row.

## Stacking

Use `zOrder` for an outward context around the rendered collection. The
[stacking guide](../../guides/dynamic-z-order.md) covers identity, lifetime and backend obligations.

## Card-grid allocation

Bounded grids choose the number of shared columns from available width, preferred minimum and backend gap, independent of the number of records. They grow equal columns only to the maximum, align at logical start and leave surplus at logical end. An incomplete final row retains those columns. A container below the preferred minimum gets one shrinking column rather than accidental horizontal overflow. The maximum includes the card frame and insets.

Minimum-only options use occupied-column stretching: empty columns collapse, and even one item can occupy the full available width. This is deliberately different from removing the cap while retaining all empty columns. Table columns, full-width cards and standalone UiCard allocation are unaffected. See [business examples](../../guides/collection-views.md#card-grid-width-preferences).

Server rendering supplies a bounded CSS layout without a client measurement, preserving meaningful content and bounds. After mounting, available-space measurement refines the column count; SSR’s initial columns can differ without replacing keyed card content. This is not a guarantee of identical pre-client geometry or native table hydration support.

`presentationOptions.stretchSingleColumn` is a boolean, default `true`. A container fitting only one column stretches it to full width, ignoring the maximum. Set `false` for a strict cap. A single record in a wider multi-column allocation remains capped; the flag alone retains default bounds. See the options reference for measurement and minimum-only behavior.

## Business summaries

Summary slots activate business summaries independently of `showSummary`, the ordinary ready-count option. Configure scope, data and source as described in the API table and [collection summary contract](../../guides/collection-summaries.md).

Summary labels span leading table columns before the first declared summary value; a first-column value shares its cell with the label. Full-height table summaries stay visible at the bottom of the record viewport. Card summaries use a separate title header above responsive field-name/value pairs, within a neutral tinted, solid-bordered, flat panel outside the bounded record scrollport. The backend reuses its card presentation; business authors supply no styling. Content-height summaries remain in normal flow. See the summary guide for placement and observable checks.

## Infinite feedback customization

Use [continuation slots and message overrides](../../guides/collection-views.md#infinite-continuation-content)
to customize loading, completion and retry feedback while preserving backend indicators and
announcements.
