# Backend authoring reference

Backends own rendered structure, toolkit integration, accessibility wiring and presentation. Core owns control state, parsing, validation timing, submission and shared interaction flow. A backend must fulfill the shared contracts without introducing a competing state or validation manager.

Start with [assembly and package protocol](assembly.md) and the [backend compliance checklist](../../agents/backend-compliance.md). Each backend package owns its installation, native mappings, customization instructions and support limits.

## Binding and helper references

| Responsibility | Reference |
|---|---|
| Assembly and package protocol | [Static imports, required modules, integration hooks, capabilities and customization documentation.](assembly.md) |
| Presentation and accessibility | [Avatars, shared styling, native integration, hidden content containment, typography and native HTML.](presentation.md) |
| Controls, forms and focus | [Editor and action bindings, form association, focus handles, search and segmented selection.](controls.md) |
| Strategy integration | [Query resolution, field policy, alignment and size integration.](strategies.md) |
| Layout and allocation | [Layout bindings, theme spacing, density and adjustable regions.](layout.md) |
| Navigation and menus | [Application navigation, entries, menus, breadcrumbs and context-menu hosting.](navigation.md) |
| Modals, drawers and floating panels | [Overlay views, lifecycle, motion, positioning and drawer allocation.](overlays.md) |
| Feedback and read-only details | [Notices, badges, panels, empty/loading states and managed feedback targets.](feedback.md) |
| Files, uploads and previews | [Acquisition, workflow presentation, progress and preview view helpers.](files.md) |
| Input frames and cooperation | [Shared surfaces, participation and control-frame ownership.](input-frames.md) |
| Collection views | [List/table/paginator bindings, measurement, summaries and footer navigation.](collections.md) |
| Collection headers, filters and badges | [Header/editor hosting, panel composition and badge interactions.](collection-presentation.md) |
| Dynamic stacking integration | [Actual root/popup registration and core-owned ordering.](stacking.md) |

Use the [binding and helper index](symbols.md) to find a named interface, helper or implementation rule.

## Data attributes in Core 0.3

Upgrade Core, the backend and its styles together. Use the corresponding 0.3
line of `@uninterface/testing` for tests. Older selectors can miss options,
source feedback or focus targets when used with the new markup.

Applications that forward complete bindings with `v-bind` can continue doing so.
If you implement a backend, filter slot attributes or use custom selectors,
update these names together with their readers.

| Previous name | Current name | Where it applies |
| --- | --- | --- |
| `data-uninterface-key` | `data-ui-option-key` | Choice, composite picker and [page size](collections.md#uipaginatorsizeselectviewprops) options |
| `data-uninterface-source-state` | `data-ui-source-state` | Source status announcements |
| `data-uninterface-select-status` | `data-ui-select-status` | Synthetic native status options |
| `data-uninterface-choice-group` | `data-ui-choice-group` | [Choice group](controls.md#uichoicegroupviewprops) focus and testing |
| `data-uninterface-tooltip-host` | `data-ui-tooltip-host` | [Tooltip trigger](../components/UiTooltip.md#slots) |
| `data-uninterface-suggestions-host` | `data-ui-suggestions-host` | Suggestions editor host |
| `data-uninterface-segmented-select` | `data-ui-segmented-select` | Segmented selection styling |
| `data-uninterface-breadcrumbs` | `data-ui-breadcrumbs` | Nuxt UI breadcrumb styling |

The private `data-ui-internal-*` namespace carries binding metadata such as
[division items](../types/UiDivisionItemBinding.md). Keep these bindings opaque.
Only the owning component consumes its specific property before rendering.
Forward unrelated application attributes, including other `data-ui-*` names.

The former `data-uninterface-retained`, `data-ui-indicator`,
`data-ui-collection-filter-editor`, `data-ui-collection-filter-panel`,
`data-ui-sort-movement` and `data-ui-sort-field` markers have been removed.
For application tests, locate the visible label or named control, or add
an application-owned test ID. A shared prefix alone does not guarantee a stable selector.
