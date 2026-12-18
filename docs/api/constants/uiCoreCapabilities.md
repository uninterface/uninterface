# uiCoreCapabilities

Lists the exact capability identifiers declared by Core.

## API

### Import

```ts
import { uiCoreCapabilities } from '@uninterface/uninterface/backend'
```

### Declaration

```ts
export declare const uiCoreCapabilities: string[]
```

### Metadata

The array is the `provides` field of Core's [capability manifest](../../../capabilities.json).
Treat it as shared, read-only metadata. Use `@uninterface/uninterface/capabilities.json` to read
the manifest in build tools. Core declares an empty `requires` array.

Use [assertUiCapabilities](../functions/assertUiCapabilities.md) to check requirements against
Core and a candidate backend. In an assembled application, use
[getUiRuntime](../functions/getUiRuntime.md) to inspect both sets of declarations. Each
requirement matches an exact identifier. Backend rendering capabilities are declared by the
selected backend. Check behavior against the linked contracts and their acceptance criteria.
[Capability matching](../../contracts/capability.md#current-declarations-and-matching)

<a name="core-capability-identifiers"></a>

### Values

| Identifier | Behavior and owning reference |
| --- | --- |
| `button.binding.v1` | Button bindings project action role, availability, activity and invocation. [Control bindings](../../guides/control-bindings.md) |
| `collapsible.binding.v1` | External expansion owners supply state and receive guarded toggle requests. [`UiCollapsibleBinding`](../types/UiCollapsibleBinding.md) |
| `collection.editor.v1` | Editable collections coordinate a local list projection and immediate add and remove actions. [Collection editor coordination](../../guides/collection-editors.md) |
| `drawer.binding.v1` | A persistent drawer borrows expansion state and sends requests to its owner. [`UiDrawerBinding`](../types/UiDrawerBinding.md) |
| `entries.selection.v1` | Entry controls coordinate selection independently of the borrowing presentation. [Entries contract](../../contracts/entries.md) |
| `entries.source.v1` | Entry controls coordinate static and asynchronous collections. [createUiEntryControl](../functions/createUiEntryControl.md) |
| `expansion.control.v1` | A business-owned control coordinates keyed expansion for collapsibles and drawers. [createUiExpansionControl](../functions/createUiExpansionControl.md) |
| `feedback.routing.v1` | Producers route and manage feedback through explicit targets. [Feedback routing](../../guides/feedback-routing.md) |
| `control.lifetime.v1` | [Activity lifetimes](../../contracts/lifetime.md) coordinate hierarchy, cancellation and [participating controls](../../contracts/lifetime.md#participating-controls). |
| `form.draft.v1` | Form and field controls coordinate drafts and accepted reset baselines. [Form contract](../../contracts/form.md) |
| `form.focus-recovery.v1` | The form can call application-owned reveal and focus recovery for invalid input. [`UiForm` behavior](../components/UiForm.md#behavior-and-responsibilities) |
| `form.save.async.v1` | The form validates and submits a snapshot through an asynchronous business operation. [Form submission](../types/UiFormControl.md#submission-and-lifetime) |
| `form.save.canonical.v1` | Successful, current submissions can explicitly adopt a complete canonical baseline. [Canonical acceptance](../types/UiFormControl.md#accepting-a-canonical-save-result) |
| `i18n.context.v1` | Localization state is scoped to the owning application. [useUiI18n](../functions/useUiI18n.md) |
| `i18n.messages.v1` | Application localization resolves namespaced message resources and overrides. [Internationalization contract](../../contracts/i18n.md) |
| `indicator.binding.v1` | Indicator bindings project activity or status from an owning control. [`UiIndicatorBinding`](../types/UiIndicatorBinding.md) |
| `input.frame.participation.v1` | Cooperating components participate in a shared field frame through explicit declaration and runtime contracts. [Shared input frames](../../guides/input-frames.md) |
| `layout.flow.v1` | Core coordinates ordered, content-sized peers with wrapping and alignment options. [`UiFlowLayout`](../components/UiFlowLayout.md) |
| `layout.grid.v1` | Core coordinates equal-width grid columns and source-order rows. [`UiGridLayout`](../components/UiGridLayout.md) |
| `layout.regions.v1` | Core coordinates named start, main and end allocations. [`UiRegionLayout`](../components/UiRegionLayout.md) |
| `list.control.v1` | A list session coordinates queries, accepted results, pagination, selection and confirmed operations. Table, list and paginator views have separate backend capabilities. [List sessions](../../guides/lists.md) |
| `list.value.v1` | An editable collection contributes one value to a parent form and owns its row editors. [`UiListValueControl`](../types/UiListValueControl.md) |
| `modal.run.v1` | An owned modal control coordinates per-run result, guarded closure and cleanup. [`UiModalControl`](../types/UiModalControl.md) |
| `navigation.drawer-control.v1` | A drawer control coordinates navigation outcomes with disclosure, closure and focus recovery. [createUiNavigationDrawerControl](../functions/createUiNavigationDrawerControl.md) |
| `overlay.run.v1` | Drawer and popover controls coordinate awaitable interaction lifetimes and results. [`UiOverlayControl`](../types/UiOverlayControl.md) |
| `record.value.v1` | A record control coordinates existing fields as one value for a parent form. [`UiRecordValueControl`](../types/UiRecordValueControl.md) |
| `responsive.context.v1` | Consumers observe the active responsive context as a read-only reactive value. [useUiResponsive](../functions/useUiResponsive.md) |
| `responsive.profile.v1` | Applications declare and install a typed responsive token vocabulary. [defineUiResponsiveProfile](../functions/defineUiResponsiveProfile.md) |
| `strategy.scope.v1` | Core coordinates strategy attachment, logical scope and barriers. [Strategy contract](../../contracts/strategy.md) |
| `style.body-margin0.v1` | An opt-in class removes the document body's margin. [Body margin utility](../styling-classes/uninterface-body-margin0.md) |
| `style.fill-height.v1` | An opt-in class fills the available height of a suitable host. [Fill-height utility](../styling-classes/uninterface-fill-height.md) |
| `style.fill-width.v1` | An opt-in class fills the available width of a suitable host. [Fill-width utility](../styling-classes/uninterface-fill-width.md) |
| `style.navigation-focus-target.v1` | An opt-in class styles programmatic focus on static navigation destinations. [Navigation focus utility](../styling-classes/uninterface-navigation-focus-target.md) |
| `table.column-binding.v1` | A typed column producer supplies reusable definition and query associations for a list session. [createUiTableColumnBinding](../functions/createUiTableColumnBinding.md) |
| `theme.measurements.v1` | Applications can read and override named theme dimensions projected into CSS. [Theme measurements](../../guides/theme-measurements.md) |
| `validation.field.async.v1` | Field validation coordinates parsing, rules, pending state and stale-result protection. Parsers and rules may also return immediately. [Asynchronous validation](../../contracts/form.md#asynchronous-validation) |
| `validation.form.async.v1` | Form validation coordinates field and whole-form checks against the current snapshot. [Form validation](../types/UiFormControl.md#using-validate-without-submitting) |

When adding or changing a declaration, update its row and the linked behavior and acceptance
criteria alongside the manifest.
