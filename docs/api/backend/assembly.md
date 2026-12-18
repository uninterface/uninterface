# Assembly and package protocol

[Backend reference](README.md) · [API reference](../README.md)

Static imports, required modules, integration hooks, capabilities and customization documentation.

## Static assembly

For an implementation workflow and evidence requirements, use the
[backend compliance checklist](../../agents/backend-compliance.md). This
reference defines the bindings; the checklist covers mapping, native
integration, inherited context and acceptance review.

Application assembly selects one backend dependency under the stable name `@uninterface/backend`. The bundler and TypeScript must resolve the same package exports. Backends may use their own source directory structure. Core components statically import individual exports such as `@uninterface/backend/UiButton.vue`; no eager registry or runtime component-name lookup is involved. Importing one component must not include unrelated views or controls. For example, UiApp alone must not pull in forms, layouts or responsive detection; UiNavbar alone must not pull in form controls or layout components.

| Export | Contract | Assembly responsibility |
|---|---|---|
| Package root | Named `uiBackend:` [`UiBackendDescriptor`](../types/UiBackendDescriptor.md) | Supply identity, dependencies, theme definitions and capabilities |
| `./capabilities.json` | Machine-readable capability manifest | Check application requirements against declared support |
| `./style.css` | Stable component/document styles and native font mapping; no font delivery | Import after one font entry, or alone for system fonts |
| `./font.css` — required | Backend-native font stack without font delivery | Import first for the recommended setup |
| `./font-cdn.css` — optional | Backend web font set with CDN delivery | Import in place of font.css |
| `./font-bundled.css` — optional | Backend web font set with local font assets | Import in place of font.css and deploy emitted assets |
| `./layout` | Named `uiLayoutPresentation:` [`UiLayoutPresentation`](layout.md#uilayoutpresentation) | Supply peer spacing and optional density levels to linear/flow/grid layouts; `layout.spacing.v1` |
| `./focus` | Named `uiFocusPresentation:` [`UiFocusPresentationBinding`](../types/UiFocusPresentationBinding.md) | Supply immutable presentation-only element bindings; `focus.presentation.v1` |
| Individual `./UiXxx.vue` modules | Default Vue views in the [binding references](README.md#binding-and-helper-references) | Resolve static per-component imports |
| `./integration` | Default [`UiBackendIntegration`](assembly.md#uibackendintegration) export | createUiApplication installs native contexts, locale resources and icon defaults |
| `./vite` — optional | Default factory callable without arguments returning Vite `PluginOption` entries | Apply alongside the Vue plugin when using Vite and the hook is exported |

A backend may additionally accept documented backend-specific presentation options in its build hook; no-argument invocation must retain its default setup. Core does not define the native option schema.

Optional means a backend need not export that hook; it does not mean consumers may omit an exported integration requirement. The Vite hook must be executable JavaScript when the build configuration imports it; `.mjs` is suitable. It may supply backend-specific compilation and CSS processing. Vue setup supplies toolkit services without registering an eager component catalog, owning business controls or routing, or requiring a new rendered business boundary.

Assembly tooling can discover hooks from explicit package exports. An absent optional export needs no action; a declared hook that fails to resolve or execute is an integration error and must not be silently ignored. Required exports must resolve, and capability gaps fail requirement checks. Only the selected backend's hooks are applied. Business imports remain `@uninterface/uninterface`.

Together, [Core setup](../../getting-started.md) and the selected backend's
setup guide must provide a complete installation and verification path. Each
backend documents its install command, compatible releases, required
configuration, dependency and stylesheet effects, and material support
limits. From its README, readers can find these instructions and resume at the
relevant step in the compatible Core release's guide. Core owns shared Vue
setup, application initialization and the smoke test. Its protocol works with
any backend satisfying the assembly requirements.


### Customization documentation

Each backend must state whether presentation customization is supported. Where
supported, its public documentation must provide concrete application-owned
files, import/setup steps, examples, defaults and limitations, linked from its
README and setup guide. Prefer a workflow concentrated in one or two theme/config
files after initial assembly. Do not require editing installed backend source,
copying native integration plumbing or adding toolkit-specific styling to each
business component.

Distinguish toolkit facilities from options actually accepted by the adapter.
Document native tokens/configuration, merging or replacement behavior where
applicable, stylesheet order and global effects, required assets, build-time
versus runtime changes, light/dark treatment and teleported surfaces. Describe
whether adapter-owned layout spacing and insets participate. When an upstream
theme builder is relevant, explain which exported files/settings are consumed,
any required conversion, compatible versions and unsupported portions; do not
claim that an unconsumed configuration file activates a theme.

Unspecified customization retains the documented defaults. Explicit semantic
requests and control authority remain binding: presentation configuration must
not replace model ownership, validation, loading/disabled behavior or required
keyboard interaction. Recoloring an existing role differs from adding a role,
which requires implementation and capability support. Describe unsupported
customization honestly rather than implying a universal configuration factory,
theme-import format or strategy API exists. Native appearance settings belong
in backend documentation; core defines these responsibilities without maintaining
toolkit option schemas.

Provide observable verification steps for changed presentation, including
states, focus, overlays and layout behavior. State acceptance policy and evidence
separately from any accessibility-conformance claim. A configurable theme does
not authorize silently modifying native defaults to satisfy a test.

Apply the selected backend's setup requirements within the shared
application procedure. Development environments may automate the declared
hooks. See [Core package format](../../getting-started.md#package-format) for
compiled packages and source checkouts.


## Required view modules

Backend filenames match the public semantic component names, including `UiButton.vue` and `UiCheckbox.vue`. Each module exports one default Vue component. Slots are default slots unless stated otherwise. Fallthrough attributes and listeners must reach their meaningful target, not an arbitrary wrapper. Do not let consumer attributes override reserved state/association bindings. New backends are allowed different DOM structure; shared tests address roles, names, state, and results.

| Module | Props / slots | Reports or exposes | Obligation |
|---|---|---|---|
| `UiApp.vue` | [`UiAppViewProps`](layout.md#uiappviewprops); default content slot | availableHeight(number or undefined) | Application surface inheriting the document baseline, with full available width for content in document flow; `app.root.v1` |
| `UiCard.vue` | [`UiCardViewProps`](feedback.md#uicardviewprops); header/title/description/default/footer/top-end slots | Standard root listeners | Bounded content, color and portable hierarchy presentation; `card.v1`, `card.color.v1`, `strategy.hierarchy-level.v1`, `strategy.card-presentation.v1` |
| `UiContent.vue` | [`UiContentViewProps`](layout.md#uicontentviewprops); default content slot | Standard root listeners | All four content inset presets and optional bounded scrolling. `content.inset.v2`, `content.scroll.v1` |
| `UiNavbar.vue` | Optional brand, default and actions slots; standard attributes | Standard navigation-root listeners | Named navigation, ordered always-visible wrapping content, default bar presentation; `navbar.v1` |
| `UiForm.vue` | `binding:` [`UiFormViewBinding`](controls.md#uiformviewbinding); default content slot | `submit()` and `reset()` events; [`UiFormViewHandle`](controls.md#uiformviewhandle) | Form semantics, suppress competing validation, focus invalid target or named form |
| `UiField.vue` | `binding:` [`UiFieldViewBinding`](controls.md#uifieldviewbinding); editing-content slot | None | Label/control/group relationships and help/issue presentation |
| `UiTextInput.vue` | [`UiTextInputViewProps`](controls.md#uitextinputviewprops); no slot | `update(value: string)`, `blur()`; [`UiFocusHandle`](controls.md#uifocushandle) | Text edit target, uncoerced input, accessible associations, focus, disabled handling |
| `UiRadioGroup.vue` / `UiCheckboxGroup.vue` / `UiSegmentedSelect.vue` | [`UiChoiceGroupViewProps`](controls.md#uichoicegroupviewprops) or its [segmented extension](controls.md#uisegmentedselectviewprops), no slots | `choose(key: string)`, `blur()`; [`UiFocusHandle`](controls.md#uifocushandle) | Field-owned selection, retained values, source states and group interaction |
| `UiCheckbox.vue` | [`UiCheckboxViewProps`](controls.md#uicheckboxviewprops); no slot | `update(value: boolean)`; [`UiFocusHandle`](controls.md#uifocushandle) | Boolean selection, keyboard operation, naming/feedback |
| `UiMenu.vue` | `binding:` [`UiMenuViewBinding`](navigation.md#uimenuviewbinding); entry/icon/host slots | `open`, `close`, `activate`, `expand` | Command menu and popup/context presentation |
| `UiNavMenu.vue` | `binding:` [`UiNavMenuViewBinding`](navigation.md#uinavmenuviewbinding); entry/icon slots | `activate`, `expand` | Navigation links/disclosures and optional leaf end content via `navigation.menu.end.v1` |
| `UiSelect.vue` | [`UiSelectViewProps`](controls.md#uiselectviewprops); optional [`UiSelectViewSlots`](controls.md#uiselectviewslots) for `input.select.single.v2` | `update(value: string)`, `blur()`, `requestLoad()`; [`UiFocusHandle`](controls.md#uifocushandle) | Single choice, names and values, keyboard operation, naming and feedback |
| `UiMultiSelect.vue` | [`UiMultiSelectViewProps`](controls.md#uimultiselectviewprops); optional [`UiMultiSelectViewSlots`](controls.md#uimultiselectviewslots) for `input.select.multiple.v2` | `update(value: string[])`, `clear()`, `blur()`, `requestLoad()`; [`UiFocusHandle`](controls.md#uifocushandle) | Field-owned membership, retained choices, locked selections and source status |
| `UiButton.vue` | [`UiButtonViewProps`](controls.md#uibuttonviewprops); content slot | Standard target listeners; [`UiFocusHandle`](controls.md#uifocushandle) | Correct action/submit/reset type, loading/disabled OR rule and keyboard semantics |
| `UiButtonGroup.vue` | [`UiButtonGroupViewProps`](controls.md#uibuttongroupviewprops), native attributes and default slot | Native group listeners | Joined actions and toggles with an accessible group name and independent activation |
| `UiToggleButton.vue` | [`UiToggleButtonViewProps`](controls.md#uitogglebuttonviewprops), default and icon slots | `request(next: boolean)` and [`UiFocusHandle`](controls.md#uifocushandle) | Stable label, pressed state and read-only presentation |
| `UiRegionLayout.vue` | binding: [`UiRegionLayoutViewBinding`](layout.md#uiregionlayoutviewbinding); named region slots | None | Bounded vertical scroll grouping, retained supporting regions, overflow escape |
| `UiLayout.vue` | `binding:` [`UiLayoutViewBinding`](layout.md#uilayoutviewbinding); keyed child slots | None | Allocate space in source order, preserve children, provide named focusable scrollports |

Vue's declared custom events must not accidentally fall through and fire twice on a native root. Backend events report interactions; core decides state transitions. Do not hold a competing form model. Backend views may coordinate presentation privately, for example to arrange a checkbox and its field label while keeping group headings separate. Registration cleanup belongs to the view lifecycle and must not reset control state. Transient widget state necessary to operate a toolkit may stay inside the backend, but must track the supplied control bindings and must not own business lifecycle decisions.


## Acceptance and limits

Use the same business scenario and behavior tests against each separately assembled backend. Verify keyboard/focus, labels/descriptions, groups, pending/disabled state, and feedback in a browser as well as control/DOM tests. Backend-specific visual checks may supplement these rules; declarations are not conformance evidence.

Backends may use native controls or composite toolkit controls. Each backend owns its DOM structure and fulfills the shared binding contracts. Full generalized strategy negotiation, runtime backend switching, business-facing portal APIs and rich inputs are not implemented. Toolkit backends may internally teleport picker surfaces while preserving the shared associations and lifecycle. The selected build must not include unselected backend styles or view implementations.

Ordinary UiRegionLayout arrangements compose the existing UiLayout view. Grouped scrolling uses the dedicated UiRegionLayout backend view. Each named region becomes one keyed allocation, possibly containing multiple root nodes. The shared linear/reactive/division/scroll contracts apply; see [`UiRegionLayout`](../components/UiRegionLayout.md).

UiFlowLayout uses the UiLayout view with content division. The resolved
binding supports `start`, `center`, `end`, `stretch`, and `baseline`
alignment. `layout.align.v2` covers explicit cross-axis alignment,
including first text baselines in horizontal rows and logical edges
under RTL. In horizontal `center` and `baseline` rows, the view centers
direct icons using the keys in `centeredItems`. See
[`UiLayoutViewBinding`](layout.md#uilayoutviewbinding).

Content division packs items at the arrangement start. Proportional
division follows the supplied shares, and children retain their sizing
contracts. Each wrapped baseline row aligns independently. Preserve the
first meaningful baseline through allocation and control wrappers using
native CSS alignment. Buttons contribute their captions. Above-labelled
fields contribute their first label row. Integrated and hidden-label
fields contribute editor text. Opaque and other text-free peers use native
baseline fallback. UiRegionLayout rejects baseline alignment. See
[`UiFlowLayout`](../components/UiFlowLayout.md) and
[field alignment](../../guides/field-alignment.md#selectable-peer-baseline-alignment).


### UiBackendIntegration

Supply optional `measurements: Partial<UiThemeMeasurements>` with the adapter's preferred lengths for [catalogue measurements](../types/UiThemeMeasurements.md). Core fills missing keys, applies application overrides and projects the effective values into CSS. Use the same named value in backend CSS if a surface needs that measurement.

Export a default integration object from `./integration` with `locales: UiLocaleSource<unknown>`, `initialLocale` (the initial English native resource), `icons: UiIconCatalogue`, and `create({ i18n, nativeLocale, ssr })`. The factory returns an optional native Vue `plugin`, optional renderless/context `Root` component, and optional `dispose(): void` hook for native resources. The `ssr` boolean is true for both server rendering and client hydration, allowing native services to enable their SSR mode. Native ID generators must be per application/request, use the Vue application ID namespace, and produce matching server/client identifiers. Native services and contexts are created per application; native locale resources are prepared before `nativeLocale` and the active i18n snapshot update. Native providers use the live ref, preserve slots and control identity, and must not add styling/layout boundaries. Native resource cleanup runs once on app unmount or pre-mount `app.ui.dispose()`, and after a later setup failure. Cleanup attempts all registered releases even if one throws; factories must release their own partial allocations if `create` itself throws. Resource maps include declared aliases; `backend` integration overrides are assembly-owned and must match the statically selected view modules. Do not register every toolkit component globally.


## Browser testing integration

A backend supplies a separate `./testing` export for the **component testing adapter contract** in `@uninterface/testing` (`docs/adapter-contract.md`). This export stays outside production imports. It maps actual rendered select/checkbox parts and does not replace shared acceptance requirements.

For mounted DOM select tests, supply `uiDomTestAdapter` from `./testing/dom`.
The mapping resolves the rendered selection and owned popup. See the DOM
select section of the same adapter contract.

