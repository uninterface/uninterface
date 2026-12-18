# Capability contract

Capabilities use explicit identifiers, JSON declarations and requirement checks. Conditional dependency resolution and automatic requirement discovery are not provided.

## Business meaning

A capability names a documented behavior an implementation can fulfill. A component name alone does not establish support for every behavior: fixed layout division, for example, does not imply user-adjustable division.

Applications declare the capabilities they need. Core and the selected backend supply support declarations. An unmet requirement is an error; silently replacing it with weaker behavior does not fulfill the contract.

### Capability scope

Use one versioned identifier for a behavior whose options must be supported as a
complete set. Advance the version when the required set changes after release.
For example, `content.inset.v2` guarantees all four
[content inset presets](../api/components/UiContent.md).

Use a separate identifier when the contract allows implementations to offer the
surrounding behavior with or without the feature and consumers can usefully
require the feature separately. For example, `content.scroll.v1` lets an
application require bounded content scrolling in addition to the insets.

## Current declarations and matching

Core and backend packages expose `capabilities.json`. Capability identifiers are exact strings with a version suffix, such as `actions.v1` or `theme.colors.v1`. The backend descriptor exposes its supported identifiers at runtime. See [`UiBackendDescriptor`](../api/types/UiBackendDescriptor.md) and the [backend assembly contract](../api/backend/README.md).

The [Core capability index](../api/constants/uiCoreCapabilities.md#core-capability-identifiers)
links each declared Core ID to its owning behavior or public API.

`createUiApplication(root, { requires })` checks explicit requirements against the union of core and selected-backend capabilities before mounting. Components also check the capabilities needed by their supplied options. Business code can inspect active support through [getUiRuntime](../api/functions/getUiRuntime.md). Tooling checking an arbitrary candidate can use [assertUiCapabilities](../api/functions/assertUiCapabilities.md).

Capability checks match literal identifiers. Application build tooling can compare explicit manifests before execution. Check versions and dependency resolution in application assembly, and use the documented acceptance criteria to verify behavior.

### Compatibility across capability versions

Implementations that offer compatibility with an earlier version of the same
capability declare both versions and fulfill both contracts. Each requirement
succeeds only when its exact ID is declared. When a capability consolidates
separate feature IDs, consumers of a retired ID require the consolidated
capability.

| Current capability | Earlier contract the backend can explicitly declare |
| --- | --- |
| [`content.inset.v2`](../api/components/UiContent.md) | `content.inset.v1` for ordinary and flush insets |
| [`layout.division.v2`](../api/components/UiLayout.md#space-division-and-ordering) | `layout.division.v1` for equal, proportional and adaptive content allocations |
| [`layout.align.v2`](../api/components/UiLayout.md#cross-axis-alignment) | `layout.align.v1` for positional alignment |
| [`layout.resize.v2`](../guides/layout-framing.md#named-snap-points) | `layout.resize.v1` for regular resizing |
| [`input.frame.sizing.v2`](../guides/input-frames.md#editor-width-bounds) | `input.frame.sizing.v1` for maximum editor width and frame spacers |
| [`upload.region.v3`](upload-region.md#backend-fulfillment) | `upload.region.v2` for upload regions with a backend-chosen boundary |
| [`notice.v2`](../api/components/UiNotice.md) | `notice.v1` for the base notice view |
| [`badge.v2`](../api/components/UiBadge.md) | `badge.v1` for the badge using its backend default |
| [`link.v2`](../api/components/UiLink.md) | `link.v1` for ordinary navigation links, including links with passive card content |
| [`input.segmented-select.v2`](../api/components/UiSegmentedSelect.md) | `input.segmented-select.v1` for joined single selection with the default color |
| [`input.select.single.v2`](../api/components/UiSelect.md#custom-option-and-selected-value-content) | `input.select.single.v1` for ordinary single selection with text labels |
| [`input.select.multiple.v2`](../api/components/UiMultiSelect.md#custom-option-and-selected-value-content) | `input.select.multiple.v1` for ordinary multiple selection with text labels |

UiSegmentedSelect checks `input.segmented-select.v2` at setup, including
when the source is empty or every item uses the default color. Every v2
backend must support [per-item theme roles](../guides/segmented-selection.md#segment-colors).
Authors can omit `color` on any item to use `primary`.

The single-select v2 contract accepts both display slots and defines the text
fallback on either surface. The two independent declarations
`input.select.single.rich-option.v1` and `input.select.single.rich-value.v1`
describe the actual rich rendering available from the backend. Slot use
requires v2. Applications can query the rich declarations or require them
explicitly. Backends select the presentation through their implementation.

Multiple selection follows the same two levels. Use
`input.select.multiple.v2` for the two slots and query or explicitly require
`input.select.multiple.rich-option.v1` and `input.select.multiple.rich-value.v1`
for the corresponding rich displays. The value slot applies to each selected
item the backend presents individually.

`layout.inline.v1` provides [inline peer layout rendering](../api/components/UiLayout.md#inline-layouts)
for linear, flow, start/end, and grid layouts. It is required when the
application requests the inline wrapper mode.

### Control focus

`button.group.v1` provides [`UiButtonGroup`](../api/components/UiButtonGroup.md) with horizontal and vertical presentation, accessible group naming and independent mixed actions and toggles. Require each child's capabilities separately, including `button.toggle.v1` for [`UiToggleButton`](../api/components/UiToggleButton.md).

`control.focus.v1` declares the asynchronous focus handle for [`UiButton`](../api/components/UiButton.md), [`UiToggleButton`](../api/components/UiToggleButton.md), [`UiTextInput`](../api/components/UiTextInput.md), [`UiCheckbox`](../api/components/UiCheckbox.md), [`UiSwitch`](../api/components/UiSwitch.md), [`UiSelect`](../api/components/UiSelect.md), [`UiMultiSelect`](../api/components/UiMultiSelect.md), [`UiRadioGroup`](../api/components/UiRadioGroup.md), [`UiCheckboxGroup`](../api/components/UiCheckboxGroup.md), [`UiSegmentedSelect`](../api/components/UiSegmentedSelect.md) and [`UiInputFrame`](../api/components/UiInputFrame.md). [`UiNumberInput`](../api/components/UiNumberInput.md) uses the same guarantee through its frame and editor in both layouts. The [common focus API](../guides/controls.md#focus) defines the results, and the [backend reference](../api/backend/controls.md#uifocushandle) defines view obligations. The focus handles on temporal inputs, file inputs and upload regions belong to their respective component contracts. Disabled handling remains part of each control's base interaction contract.

### Optional strategy preferences

`strategy.scope.v1` declares core attachment, logical scope and barriers. Backend strategy capabilities declare query integration with documented value subsets; they do not imply every vocabulary value is implemented. See the [strategy support contract](strategy.md#common-vocabulary-and-support). Participants ignore concerns they do not implement. Implemented common concerns agree on requested values before applying their documented fallback relationships; ordinary presentation remains usable. Explicit capability requirements are still enforced: an application requiring an absent strategy capability fails rather than treating optional fallback as fulfillment.

### Theme-color declarations

`theme.colors.v1` declares the six baseline roles. Optional `themeColors` definitions describe extensions; `theme.color.<name>.v1` declares support for each extension. Color-consuming component capabilities require the shared baseline. Claims without valid definitions or baseline support are rejected by the shared validator. Applications explicitly declare required extensions. See [theme colors](../guides/theme-colors.md).

## Failure behavior

Known unmet requirements must fail the build when found during a build check. Runtime checks throw an error identifying the selected backend and missing capabilities. They must not reduce a required feature to a warning or silently substitute an unrelated presentation. Application error handling may report the failure, but cannot treat the unsupported operation as fulfilled.

Static verification covers only requirements available to the checker. A successful scan does not prove that all future dynamic combinations are supported; runtime checks remain necessary.

## Implementation responsibility and verification

Every declared capability must document its business meaning, implementation obligations, limits and observable acceptance criteria. Support declarations must agree with those contracts. Tests derive from the rules, preferably before implementation, and exercise supported behavior through Uninterface; declarations alone are not conformance evidence.

Verify that supported requirements pass, absent identifiers fail, invalid theme declarations fail, and failures do not activate a weaker substitute. Browser and manual checks remain necessary for interaction, geometry and accessibility claims. See the [test-kit contract](test-kit.md).

## Component and presentation declarations

Text editor extensions declare `input.text.readonly.v1`, `input.text.password.v1` and `input.text.multiline.v1`. Their exact behavior and backend obligations are defined by [`UiTextInput`](../api/components/UiTextInput.md). These capabilities are independent of `input.text.v1` and `control.focus.v1`; declare each capability separately. `theme.color-mode.v1` covers the shared application ownership/inheritance contract, not merely a toolkit's ability to render a dark palette.

`input.radio-group.v1` and `input.checkbox-group.v1` require the full corresponding [choice group](../guides/choice-groups.md) contract, including async source states, retained values, naming, availability and keyboard/focus behavior. `input.checkbox.tristate.v1` additionally requires sentinel representation, mixed presentation and indeterminate-to-checked activation; it is independent of binary checkbox support.

`focus.presentation.v1` declares presentation-only bindings for author-supplied focus targets, fulfilled through the backend `./focus` module and stylesheet. It is separate from `control.focus.v1`, which moves focus through a control handle. See [focus presentation](../guides/focus-presentation.md).

`native.content.v1` declares the complete [native HTML content baseline](native-html.md), supplied through the backend stylesheet. It covers the documented native set without per-element component imports or author CSS. Application setup can require it before mounting; capability matching does not detect an omitted stylesheet or prove visual conformance.

`text.presentation.v1` covers all [uiTextStyle](../api/functions/uiTextStyle.md)
options for native elements. Backends ship size, weight, muted foreground,
and line limits in their ordinary stylesheet. A line limit draws an ellipsis
on overflow and preserves the full text in the DOM.

### Collection editor coordination

collection.editor.v1 is the core local projection/action coordination contract in [collection editors](../guides/collection-editors.md). collection.editor-focus.v1 is the backend integration with the optional core recovery callback, registered field focus handles and creation-action fallback described in [backend collection views](../api/backend/collections.md#editable-collection-focus-coordination). These are separate from list.value.v1 (draft ownership) and control.focus.v1 (individual focus handles). A matching attached collection requires backend recovery support at runtime; generic collections without the attachment retain their existing behavior. Verify immediate insertion/removal, view-local focus, stale-target cancellation and native fallback, not merely the presence of focus methods.

## Proposed extensions — not implemented

A broader model may express dependencies among backends, components, strategies and plugins, including conditional support and combinations. It would need to identify the origin of each requirement, distinguish unresolved support from verified support and retain hard errors for known mismatches. General version negotiation, conditional matching and automatic requirement discovery have no public API yet.

The [plugin contract](plugin.md) distinguishes backend-specific extensions from higher-level compositions. Their eventual declarations should express actual dependencies without requiring a backend list for an independent composition. Capability matching would establish support; it would not replace [strategy agreement](strategy.md) or choose a conflict-resolution policy.
