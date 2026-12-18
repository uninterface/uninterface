# UiList

`UiList` presents accepted collection items as a vertical list or equal-width grid.

## API

### Import

```ts
import { UiList } from '@uninterface/uninterface'
```

### Props

| Prop | Type | Default | Meaning |
| --- | --- | --- | --- |
| `binding` | [`UiListBinding`](../types/UiListBinding.md)`<T, F, S>` | Required | List session supplying accepted rows, item context and query operations. |
| `ariaLabel` | `string` | Required | Nonempty accessible list name. |
| `columns` | `number` | Omitted | Positive integer for the number of equally sized columns. Use columns or columnWidth. |
| `columnWidth` | `string` | Omitted | Positive CSS length in rem, em or px for a responsive column minimum. Use columnWidth or columns. |
| `height` | `'content' \| 'full'` | `'content'` | Content height or a bounded full-height viewport. [Height and scrolling](../../guides/lists.md#height-and-scrolling) |
| `scroll` | `'vertical' \| 'horizontal' \| 'none' \| 'both'` | `'none'` | Permitted scroll axes. Full height automatically enables vertical scrolling. |
| `loading` | `boolean` | `false` | Adds an external loading condition to the binding’s pending state. |
| `infinite` | `boolean` | `false` | Enables automatic continuation. Requires a bounded full-height scrollport and an accumulation binding. |
| `messages` | [`UiCollectionMessages`](../types/UiCollectionMessages.md) | Application messages | Per-view continuation and completion message overrides. |
| `showSummary` | `boolean` | `false` | Shows the localized ready loaded-item count. |
| `zOrder` | [`UiZOrder`](../types/UiZOrder.md) | Omitted | Outward stacking identity. [Stacking](../../guides/dynamic-z-order.md) |

### Slots

| Slot | Slot props | Use and fallback |
| --- | --- | --- |
| `default` | [`UiListSlotProps<T>`](../types/UiListSlotProps.md) | Renders a record using its item and control context. |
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
| `scroll` | Collection surface | Observe native scroll events on the list surface when it owns scrolling. For content-height lists, attach vertical scroll observation to the scrolling ancestor. |
| Record actions | Authored item content | Attach interaction listeners to the element that owns the action. |

### Strategies

None.

## Usage

With neither column option, items form one column. Content height leaves vertical scrolling to an ancestor. Full height consumes the containing layout’s bounded allocation and enables internal vertical scrolling.

`scroll` defaults to `none`; `horizontal` or `both` explicitly permits horizontal scrolling. With full height, `none`/omission resolves to vertical scrolling and `horizontal` resolves to both axes. Explicit `vertical`/`both` requires full height. Thus bounded height always enables vertical scrolling, independently of horizontal permission. Backends manage `overflow-x` and `overflow-y` separately: no implicit horizontal scrolling and no vertical scrollbar in content-height mode. Optional `infinite` requires an accumulation binding and full height; no explicit vertical scroll prop is needed.

See [Slots](#slots) for item context and empty or failed continuation content. Adapt source errors before exposing them to users.

```vue
<UiList :binding="orders.bindings.list" aria-label="Orders" column-width="18rem">
  <template #default="{ item, context }">
    {{ item.name }}
    <UiButton v-if="context.bindings.removeButton" :binding="context.bindings.removeButton">Remove</UiButton>
  </template>
</UiList>
```

The owner explicitly loads and disposes the control. Mounting, duplicating, hiding or changing this view never does either. Changing binding identity requires a keyed remount. Core coordinates localized state, shared announcements and automatic continuation budgets. Adapters own list semantics, grid/scroll geometry, keyboard targets, selection and focus. No row click implicitly activates or selects its item.

The control can publish the confirmed current item with `setCurrent(key)`.
The item slot exposes `context.current`. Descendants can read it through
[useUiListItemState](../functions/useUiListItemState.md), and
[`UiCard`](UiCard.md#current-list-items) uses it for its current treatment.
Set `aria-current` on the intended primary link when the row has one.

Verify the same binding in a table and list stays synchronized; nested actions invoke once; append does not replace mounted editors; failure keeps accepted items and offers explicit retry. Automatic continuation stops after three successful chunks in one near-end episode. See [lists](../../guides/lists.md) and [selected presentation contracts](../../contracts/list-view-decisions.md).

Successful nonempty lists have no persistent loaded-item summary by default. Optional `showSummary?: boolean` (default false) opts into it. Loading, uninitialized, empty, stale, error and explicit infinite-source completion feedback remain; accessibility announcements are independent of this visible-summary choice. Verify these states separately and avoid duplicating a paginator's range/total.

When selection is enabled, the supporting backends place the native checkbox in a content-sized leading column beside each item's content, aligned at the start of the item. This low-level arrangement wraps arbitrary slot content. For selectable cards with the checkbox inside the frame and selected-card treatment, use [`UiCollectionView`](UiCollectionView.md). With selection disabled, content uses the full width without an empty selection column. The adapter owns this arrangement; business slots need no checkbox positioning or backend styles. Only the checkbox changes selection: ordinary content and nested actions are not selection labels or row-click targets. Protected/disabled items retain a disabled checkbox in the same position. Verify pointer and Space-key toggling, selection retention across presentations, native checkbox dimensions, and no overlap with content at desktop/mobile widths.

## Loading

See [collection read states](../../guides/collection-views.md#queries-sizing-and-loading) for
masks, external loading and retained records. See [read failures and recovery](../../guides/lists.md#read-failures-and-recovery)
for the empty slot, error causes and retry.

The empty slot replaces the list result area. The continuation status stays in the list continuation area.

## Stacking

Use `zOrder` for an outward context around the rendered collection. The
[stacking guide](../../guides/dynamic-z-order.md) covers identity, lifetime and backend obligations.

## Infinite feedback customization

Use [continuation slots and message overrides](../../guides/collection-views.md#infinite-continuation-content)
to customize loading, completion and retry feedback while preserving backend indicators and
announcements.
