# UiCollectionFilter

A logical Vue render host for one reusable filter editor.  It renders the binding's stable business view with no wrapper/backend view of its own; existing fields, inputs and popup hosts supply native surfaces.

## API

### Import

```ts
import { UiCollectionFilter } from '@uninterface/uninterface'
```

### Props

| Prop | Type | Default | Meaning |
| --- | --- | --- | --- |
| `binding` | [`UiCollectionFilterBinding`](../types/UiCollectionFilterBinding.md) | Required | Business filter editor binding and session. |
| `presentation` | `Partial<`[`UiFilterPresentationContext`](../types/UiFilterPresentationContext.md)`>` | Omitted | Overrides inherited or default filter presentation context. |
| `zOrder` | [`UiZOrder`](../types/UiZOrder.md) | Omitted | Outward stacking identity. [Stacking](../../guides/dynamic-z-order.md) |

### Slots

| Slot | Slot props | Use and fallback |
| --- | --- | --- |
| `default` | [`UiCollectionFilterViewContext`](../types/UiCollectionFilterViewContext.md) | Replaces the view registered by the binding. The authored slot owns forwarding and editor cooperation. |

### Events

| Event | Arguments | When it fires |
| --- | --- | --- |
| `applied` | `(result: 'committed' \| 'unchanged')` | Reports an accepted submit or clear from the current view context. The consumer can close its filter surface. Direct binding calls, stale work and remote read completion have separate lifecycles. |

### Native listeners

| Listener or mode | Target | Behavior |
| --- | --- | --- |
| Supported DOM observations | Authored or registered filter editor | Use the scoped filter controls and their editor or form listeners. The responsive surface can move between inline and popup presentation. Use `applied` for notification after a successful submit or clear. |

### Strategies

| Strategy | Logical target | Effect and precedence |
| --- | --- | --- |
| [`uiSearchFilterPresentation`](../strategies/uiSearchFilterPresentation.md) | `collection-filter` | Selects presentation for the built-in search editor. Controls within it resolve their own field and button strategies. |
| [`uiChoiceFilterPresentation`](../strategies/uiChoiceFilterPresentation.md) | `collection-filter` | Selects presentation for the built-in choice editor. Controls within it resolve their own field and button strategies. |
| [`uiRangeFilterPresentation`](../strategies/uiRangeFilterPresentation.md) | `collection-filter` | Selects presentation for the built-in range editor. Controls within it resolve their own field and button strategies. |

## Usage

This is also the standard host for the [built-in search, choice and range filters](../../guides/filter-patterns.md). Their control factories register the default views; pass the resulting binding without selecting a separate filter-specific component. Optional presentation adaptations customize those views while preserving the same session.

Attributes forward to the registered view. Custom slot authors own attribute forwarding and semantic/editor cooperation.

Event `applied(result: 'committed' | 'unchanged')` fires only for view-context submit/clear, not live updates or direct binding calls. A column popup can close on this event. The component borrows and claims the session; unmount/deactivation releases the claim without disposal or implicit discard. Concurrent active editor views for one binding reject. Availability is exposed for host selection/disabled handling, not automatic registration removal.

```vue
<UiCollectionFilter :binding="amount.binding" />
<!-- Inside a column filter slot, context is inherited automatically. -->
<UiCollectionFilter :binding="amount.binding" @applied="close" />
```

Default context is filter-row/inline/single-row with labelProvided=false, summaryProvided=false and individual submission. Column popups supply table-column/popover/stacked and labelProvided=true. Partial overrides remain reactive. Group submission is rejected until its transaction contract exists. Logical strategy target is `collection-filter`; standard z-order participation adds no visible wrapper.

Verify inherited/custom context, stable input/focus on reactive context changes, retained draft after conditional relocation, one-editor ownership and cleanup. Actual popup focus/geometry remains backend/browser acceptance.

See [reusable collection filters](../../guides/collection-filters.md) for ownership, examples and acceptance.

A custom default slot can wrap the registered `editor` once. See [the single-editor contract](../../guides/collection-filters.md#observable-verification) for the complete slot and lifetime rules.