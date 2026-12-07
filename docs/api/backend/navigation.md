# Navigation and menus

[Backend reference](README.md) · [API reference](../README.md)

Application navigation, entries, menus, breadcrumbs and context-menu hosting.

### UiNavbar implementation guidance

UiNavbar needs no binding type. It forwards the optional brand, default and actions slots in that order and standard attributes to its navigation landmark. Core supplies `data-navbar-orientation="horizontal" | "vertical"` and `data-navigation-boundary` on the view. Preserve both on the rendered root. See [UiNavbar](../components/UiNavbar.md) for the complete `navbar.v1` contract.

**Stack a vertical navbar vertically:** place branding above navigation, followed by actions, even when all three would fit in one row. Stack ordinary navigation links within their group as well. Keep groups at the start of the block axis; do not stretch the navigation group to distribute unused height or push actions to the far inline edge. Theme-owned spacing and wrapping within opaque branding/action content remain backend responsibilities. Horizontal navbars retain their always-visible wrapping row.

Core derives orientation from the nearest designated `UiRegionLayout` navigation allocation: horizontal region arrangement means a vertical side navbar; vertical region arrangement means a horizontal top/bottom navbar. Standalone and undesignated navbars default to horizontal. This is independent of viewport width, available space, elevation and separator visibility. No author CSS, width breakpoint or new public orientation prop is needed.

This is Uninterface's presentation advice, implemented by supporting backends. Bootstrap's [vertical nav guidance](https://getbootstrap.com/docs/6.0/components/nav/#vertical) supplies a conventional precedent for explicit stacking; its [navbar responsive behavior](https://getbootstrap.com/docs/6.0/components/navbar/#responsive-behaviors) does not define automatic sidebar orientation.

Render only the acknowledged logical boundary, including inline-start/end for vertical navbars and none when the region owns it; remove the default horizontal border in vertical mode. Core coordinates same-axis descendant menu boundaries. Keep explicitly selected UiNavMenu presentations and arbitrary child components intact; do not rotate their internal layout or change their controls through descendant CSS. Preserve slot identity, keyboard order, focus, accessible naming and ordinary link activation when orientation changes. No route state, collapse controls or menu keyboard behavior is added.

Verify start/end navigation allocations in both layout directions, framed/unframed states, LTR/RTL, narrow and generously wide side regions, multiple links, optional branding/actions and retained state/focus. A wide side navbar must still stack, while a wide top bar remains a row. DOM checks establish orientation and ownership; browser geometry verifies actual stacking and containment.

UiApp receives UiAppViewProps: the backend owns its root presentation, and the default slot supplies content. It must work without a UI context wrapper, preserve descendant order and identity, and apply fallthrough attributes to its outer surface. It must not invent landmarks, ARIA application semantics, implicit viewport sizing in document mode, clipping, or control ownership. See [UiApp](../components/UiApp.md) for the complete `app.root.v1` contract. Backend wrappers must pass the full available width through to content without root padding, gutters, centering, or maximum-width constraints. Inner layout remains a separate concern.

All types below are exported from `@uninterface/uninterface/backend`. They are data contracts for backend authors, not visual decisions the business must make. Bindings are reactive snapshots supplied by core; treat them as read-only. All non-optional members are required. [UiBackendDescriptor](../types/UiBackendDescriptor.md) is exported only from this backend-authoring entry. Business code inspects the active assembly through [getUiRuntime](../functions/getUiRuntime.md) from core.


### UiEntryStatusViewBinding

`pending`, `failed` and localized `message`. Render passive failure status distinctly from business entries. Core handles when to retry; UiSelect receives the collection state (`idle`, `loading`, `refreshing`, `ready`, `error`), pending and message, and leaves recovery actions to business source controls. Never infer source state from localized text. Do not fetch or publish competing result state.


### UiEntryViewNode

`entry: UiEntryViewNode["entry"]` is a projection of UiEntry with string-valued label, description and shortcut metadata, plus resolved loaded descendants. Optional children, expanded, selected, selectionMode, current, containsCurrent, request(event?) and status describe the view tree. Submenu children in this projection are loaded arrays, never business loader functions; use node children/status for presentation. Core resolves structure, scopes and branch state. Backends apply appropriate menu/check/radio or navigation semantics, never infer selection or current destination from focus. Cached child nodes may be supplied while collapsed; expanded alone controls visibility.


### UiMenuViewBinding

`entries`, `status`, `label`, `mode: 'inline' | 'popup'`, `open`. UiMenu.vue receives `binding` and emits open(), close(), activate(key), expand(key, open). Slots are entry({ entry }), icon({ entry, icon }) and host(UiMenuHostBindings). Backends forward the host slot without supplying its button/target. Generate buttonTrigger/contextTrigger DOM-event and ARIA bindings using the shared open state; the actual event currentTarget supplies anchor and focus return, and a contextual pointer event supplies its location. Keyboard context requests anchor to their own target. Concrete DOM, popup placement, keyboard focus and indicators belong to the backend. Supply contextTrigger focus presentation through its opaque class; match backend theme conventions, preserve forced-colors visibility, and scope styling to the bound element rather than its descendants. On KeepAlive deactivation, close any floating surface and release global listeners, invalidate pending opening work, and avoid restoring focus to the inactive page. Core resets popup open state; backends do not dispose entry controls. See the entry contract for all required interactions.


### UiNavMenuViewBinding

`entries`, `status`, `label`, `presentation`, optional `boundary`. UiNavMenu.vue receives binding and emits activate(key), expand(key, open). Slots are entry/icon. Render the selected navigation presentation with native toolkit keyboard/focus behavior. Invoke node.request(event) once when supplied; otherwise emit activate. Hrefs retain native modified-link operations. Current ancestry never forces a transient popup open. Persistent branches expand in flow. Drawer hosting is outside UiNavMenu. Routing remains application-owned. See the navigation presentation obligations below.

Register the actual navigation surface and its owned popups through `useUiMenuPopup`, directly or via `useUiNavigationPresentation`. Core uses this registration to implement `UiNavMenu.ownsTarget()` across teleports, including during responsive focus handoffs. Keep unrelated menus out of that scope and release targets as their views unmount.

With `navigation.menu.width.v1`, honor `UiNavMenuViewBinding.width` on the root
surface. `full` consumes the parent offer and stretches labelled vertical
row targets to the menu's inner inline edges. Labelled vertical root lists
use zero outer inline padding in both width modes. Preserve row padding,
nested indentation and separate floating surface geometry.
`content` uses intrinsic width, capped by the same offer. Omission retains
the backend's presentation default.
Keep the intrinsic sizes of horizontal entries, rail targets, and floating
submenu surfaces independent of this request. Width changes retain mounted
entries, current state and focus.

With `navigation.menu.end.v1`, `UiNavMenuViewBinding.renderEnd` optionally
supplies end content for vertical-tree leaf rows through `{ entry }`. Render
it inside the existing navigation target at its logical inline end. Use
phrasing content, keep a stable accessible name, and include the slot in the
target's accessible description while preserving any entry description.
Empty content takes no space. Keep the label column shrinkable and preserve
native activation when the end content is clicked.

Keep brief end content on one line and let it take its intrinsic width.
Use the row label's default typography for unstyled end content, including
font family, size, weight, line height and letter spacing. Apply the defaults
to the slot's container so authored content can supply its own text styling.

`useUiNavigationPresentation` supplies the reactive renderer to descendants.
Adapters can read it with `useUiNavEntryEnd()` and render `UiNavEntryEnd`
with the resolved leaf `entry`, `renderEnd` callback and description `id`.
The helper emits a span with class `ui-nav-entry-end`; the adapter owns its
placement and hides the empty span from layout. Adapters may render the
binding directly instead.


### useUiMenuView

Optional backend-authoring composable for command-menu interaction. Call it once in a backend view's setup with a reactive `() => UiMenuViewBinding` getter and its typed `open`, `close`, `activate` and `expand(key, open)` emitter.

It returns `host` and `surface` DOM refs, an `id`, reactive `anchor` and pointer `point`, `hostBindings`, and `first`, `close`, `activated`, `expanded` and `keyboard` operations. The view binds `host` to its host container and `surface` to its current command surface, applies `id` to the named menu, forwards `hostBindings` through the host slot, and routes item activation/expansion through the returned operations. The binding remains authoritative: these operations request changes rather than maintaining a second menu model.

The helper implements command-menu roving focus, directional navigation, Home/End, typeahead, Escape, host invocation and focus return. It listens only to events belonging to its registered surfaces and cleans up on deactivation/unmount. It does not render markup, position overlays, choose appearance or implement a navigation menubar. A backend with compatible native widget mechanics may implement these responsibilities itself instead of using the helper.

An optional third argument accepts `contextTriggerClass?: string`, an opaque backend-owned class forwarded on the contextual binding, and `nativeInteraction?: (event?: KeyboardEvent) => boolean`. The latter delegates keyboard handling and roving focus to the toolkit while that callback returns true. Keyboard dispatch supplies the event, allowing a backend to delegate supported keys while supplementing genuine gaps; the roving-focus check calls it without an event. Host bindings, outside dismissal, surface registration and explicit focus-return operations remain available. The native adapter must handle Escape/Tab closure and report activation, and register teleported surfaces with `useUiMenuPopup`. This lets a backend retain native interaction while supplementing unsupported keys. The callback must not allow both handlers to process the same key event.


### useUiMenuPopup

Optional companion for a backend popup. Call it in setup with the popup's `Ref<HTMLElement | undefined>`. It registers that surface and its logical descendant popup surfaces with the nearest menu view, independently of DOM containment or teleport destination. It returns `contains(target: Node | null): boolean`, useful when a toolkit's outside-dismissal callback must distinguish an actual outside target from a descendant overlay. Registrations are removed when the surface changes or its scope ends.

Backend views still own overlay placement, direction/theme propagation, available viewport bounds and toolkit lifecycle. Navigation views may use this registration with their appropriate native keyboard pattern. Verify nested teleported menus, sibling switching, outside dismissal, unmount/deactivation, lazy content, disabled commands and focus return; no particular popup element or native Popover API attribute is required.


### useUiMenuIconColumn

`useUiMenuIconColumn(entries: () => readonly UiEntryViewNode[], options?: { group?: () => boolean; enabled?: () => boolean; reserve?: () => boolean }): ComputedRef<boolean>` is an optional setup helper for backend menu views. It detects icons at the current level, descending through groups but not submenus. Set `group` for a transparent group to inherit the parent surface's reactive decision. Ordinary recursive submenu calls start a fresh scope. Set reserve to retain the column for vertical navigation roots and persistent tree descendants even when artwork is absent. Set `enabled` to false for horizontal root navigation; child popup scopes remain independent.

The helper only shares icon presence. Backends render native leading slots or equal-width empty, aria-hidden columns without invoking an icon slot for entries lacking an icon. Dimensions, label spacing, trailing carets, group decoration and RTL styling remain backend-owned. Unknown lazy children acquire a column when entries arrive; retained entries preserve their current column during refresh. Verify mixed siblings, icons occurring only inside a group, icon-free submenus under icon-bearing parents, horizontal roots, and lazy/update removal of the last icon.


### syncUiTargetAttributes

`syncUiTargetAttributes(target: Element, attributes: Record<string, unknown>): void` applies ordinary native attributes and Vue-style event listeners to a toolkit's actual focus target when the toolkit cannot forward them correctly. Call it after mount and updates. Pass only attributes that this helper owns, merging protected binding attributes after caller attributes. Class/style remain surface-owned; value/checked remain toolkit-model-owned and are ignored.

It removes previously managed attributes/listeners that are absent, preserves Vue `Once`/`Capture`/`Passive` suffix semantics, updates handler values without rearming fired once listeners, and respects `stopImmediatePropagation` for handler arrays. `syncUiTargetAttributes(target, {})` releases managed attributes/listeners when an adapter retains a target past its own lifetime. Storage is weakly keyed by target. Do not use it to override a toolkit's own model/events; prefer supported native-target props where they preserve the contract. Unit coverage verifies listener phase/options, updates and removal; integration must additionally verify the actual rendered target.

### uiNativeAttributes

`uiNativeAttributes(attributes, target)` accepts a Vue attribute record and a target of `'root'`, `'anchor'`, `'button'`, `'form'`, `'input'`, or `'select'`. It returns a fresh record with common HTML attributes, including microdata, `data-*`, `aria-*`, and ordinary DOM listeners such as `auxclick`, with their Vue modifiers intact. The control target adds ordinary attributes for that control, such as anchor download metadata or text input length and textarea rows. The adapter owns the actual link destination and each component's model, state and actions.

Disable implicit attribute inheritance when using this helper at a toolkit boundary. Supply controlled props explicitly after binding caller attributes. Apply the component's ownership rules to the resulting record, including ARIA and focus-related inputs. Review overlapping names against the pinned toolkit and route permitted inputs to the promised native target. For example, a passive root's HTML `title` stays advisory even if the toolkit defines a title prop that renders a heading. See the [caller attribute and listener guidelines](../../agents/backend-compliance.md#audit-caller-attributes-at-toolkit-boundaries).


### UiLinkViewProps

Render a native destination with optional semantic color and current-page indication. Preserve standard target/download attributes and capture listeners. For a disabled destination, forward Core's link role to the actual target, keep its accessible name, expose `aria-disabled="true"` and omit the active href. An application-only binding uses button semantics. Core guards and routes binding requests.
Forward click capture listeners to the actual target. Core uses Vue's vnode
hooks on the view's DOM root to install the binding listener after authored
capture listeners. The anchor's effective target and presence of `download`
determine whether Core requests the binding or leaves activation to the browser.

For a bound link, render current-page semantics from `current`. For a
direct link, forward the supplied `aria-current` attribute when present.
Render `aria-disabled` from `disabled`. Core supplies destination attributes
only with an active href. Keep the target free of destination attributes
when it has no href, including any attributes normally added by the toolkit.

Use a native `<a>` for a link with a destination. Its slot may contain inline
content in prose or passive flow content such as a card where the surrounding
HTML permits it. Render rich content directly inside the anchor or use a
wrapper whose content model permits it. A toolkit link that always adds a
phrasing-only wrapper such as `<span>` needs a native-anchor adaptation for
this contract. Reuse the toolkit's link styles where they fit. Keep nested
links, interactive descendants and descendants with `tabindex` outside the
anchor. Verify both an inline link and a link containing a passive card.
An empty-string destination still renders `href=""` so the browser can resolve
it against the document's base URL.
[HTML anchor content model](https://html.spec.whatwg.org/multipage/text-level-semantics.html#the-a-element)

An ordinary `link.v1` link accepts passive card content. `link.v2` adds the
unstyled link and linked-card cues for both link presentations. Render
`unstyled` as a block-sized target with inherited color and no additional
decoration. Retain a visible native focus indication when no linked card
supplies its own. Render a single DOM root as the actual target so core can
observe pointer, keyboard and focus state and implement the focus handle.
Declare `link.v1` when providing the ordinary link contract as well.

```ts
export interface UiLinkViewProps {
 href?: string
 color?: UiThemeColor
 disabled: boolean
 current: boolean
 unstyled?: boolean
}
```


### UiBreadcrumbsViewProps

Render a named navigation landmark and ordered trail. The default scoped slot receives item and supplies label content only. The backend owns each link/text target and its native breadcrumb treatment. Forward item.attributes (including capture listeners) to that target, use item.href for its destination, and expose exactly one current-page marker. Disabled and current items have no active destination. Separators are decorative. Do not infer application hierarchy.
Bind `item.attributes` to the actual target or to a component with that
target as its single DOM root. The attributes include Vue vnode hooks for
Core's binding listener and its cleanup.

```ts
export interface UiBreadcrumbsViewProps {
  status?: UiEntryStatusViewBinding
 label: string
 items: readonly {
   key: string
   current: boolean
   href?: string
   disabled: boolean
   attributes: Record<string, unknown>
 }[]
}
```


## Navigation menu presentations and hosting

`UiNavMenuViewBinding` supplies presentation (horizontal/vertical-tree/vertical-popup/icon-popup). Entry nodes include containsCurrent and an optional request(event) callback; use the callback once for ordinary native activation, synchronously passing the MouseEvent before browser navigation. Retain modified-link operations. Callback absence retains activate emission for manually constructed bindings. Core supplies navigation-only entries with shortcut and check selection removed; do not reserve a command-check column.

Render leading icons and forward entry/icon slots at every depth, including groups. Current ancestors use the toolkit's active treatment without receiving aria-current. Persistent branches use native in-flow disclosure/list behavior; transient branches use native floating behavior. Never infer a confirmed destination from a click.

`UiBreadcrumbsViewProps` adds optional status and per-item actionable. Text-only ancestors stay text; key-only actionable ancestors need keyboard-operable buttons; hrefs remain links. Render localized status for the current location and leave recovery actions to the application. Root/nav landmark and live-region markup stay backend-owned.


### useUiNavigationPresentation

`useUiNavigationPresentation(binding: () => UiNavMenuViewBinding, surface: Ref<HTMLElement | undefined>)` is an optional backend helper for mode-switch mechanics. It measures the backend surface before/after a presentation change, animates changed width/height with reduced-motion support, cancels interrupted motion and retains focus on an available entry or ancestor. It returns hint, hintId and target event bindings for rail labels on hover/focus; the backend renders the themed tooltip in its overlay target (body when none), with the supplied position and identity. Escape/scroll/teardown dismisses it without consuming native menu interaction. An expanded rail root suppresses its hint, including a hint already visible before native expansion. Render only one hint mechanism per item; do not add a second native tooltip alongside it. Backends render their own surface and rows; data-entry-key identifies focus targets. This helper does not determine row dimensions or icon artwork.

UiNavMenuViewBinding.boundary is none or a logical inline-start/inline-end/block-start/block-end edge. Core coordinates ownership; backends render exactly that root edge (or the normal orientation edge for manually constructed bindings that omit it), removing duplicate native root borders while preserving active indicators. UiNavbar receives data-navigation-boundary on its target.

Keep root icon alignment consistent across tree, flyout, and rail. Root width
follows the [width binding](#uinavmenuviewbinding). Native rows and leading slots
supply the geometry. For root rail entries, set the default artwork box from
the `navigation-rail-icon-size` [theme measurement](../../guides/theme-measurements.md)
and supply a backend default that reflects the theme. Preserve explicit artwork
sizes in custom icon slots and keep labelled flyouts at their own scale. The
default catalogue includes `menu-item` for missing rail artwork.


### Keyboard context-menu event ownership

When consuming ContextMenu or Shift+F10 for a UiMenu context trigger, cancel the shortcut and preserve its trigger as the keyboard anchor/focus-return target. A browser may dispatch a subsequent `contextmenu` after focus enters a teleported popup; the original host listener cannot catch that event. The optional useUiMenuView helper guards one pending context event within the trigger/registered popup family, including key-release dispatch, and resets on subsequent keydown, pointerdown, close or lifecycle cleanup. Do not globally disable native context menus, suppress unrelated targets, or reinterpret the follow-up as a new pointer invocation. Verify Escape return to the original trigger and ordinary later right-click behavior; DOM event wiring does not establish browser-native UI acceptance.


### Context-menu point and viewport resizing

`useUiMenuPoint(source, anchor)` is an optional backend helper. Both arguments are getters: `source` supplies the original readonly `{ x: number; y: number } | undefined` in client coordinates, and `anchor` supplies the invoking `HTMLElement | undefined`. It returns a computed effective point, clamped independently to the current document viewport width/height. The source point is never mutated; growing the viewport restores the original point where possible. Undefined leaves button/keyboard element anchoring intact.

The helper observes the anchor's owning window only while mounted/active with a point. It updates on resize, source/anchor replacement and KeepAlive reactivation, removing listeners on deactivation/unmount or switching to an element anchor. Before a client viewport is available it returns a copy of the source; no server DOM access is required. This helper constrains the document viewport for ordinary window resizing, not a separate pinch-zoom/virtual-keyboard policy.

Backend views consume this point through their native floating reference or backend positioning mechanism. The backend owns flipping, collision margins, final viewport constraints, sizing and descendant positioning. Do not overwrite the original click point, remount the menu, close it or move focus merely to accommodate resize. Validate root and nested menus through shrinking/expanding viewports; DOM/state tests do not prove painted containment.



## Inline trees

Keep the source hierarchy, selection and disclosure under Core's ownership. Consume native-only attributes that enable toolkit reordering or filtering before forwarding attributes to the native tree. Preserve ordinary authored attributes and listeners on the tree surface.

`UiTreeViewBinding<T>` supplies the hierarchy projection, visible order, selected and expanded state, field associations, and guarded selection and disclosure requests. The binding’s `describedBy` combines caller and field description IDs. Carry them to the tree and its rows, together with relevant row metadata and loading descriptions. `UiTreeViewNode<T>` adds loaded children, parent identity and visible branch loading state to the typed slot payload. `UiTreeViewStatus` identifies a loading root or branch. `UiTreeViewSlots<T>` provides internal `loading` and `feedback` slots. Place the loading slot on the affected row and the root-loading feedback slot outside the tree's composite role. Pass the IDs from `useUiTreeView` to associate loading descriptions with the affected rows. Use the projected `expandable` state for disclosure.

When `binding.empty` is true, invoke the dedicated `empty` slot once outside the tree role. Core supplies the public `#empty` content or a localized UiEmpty default. Keep empty rendering separate from loading feedback and suppress any duplicate native empty copy or allocation. Successful emptiness is passive, with no tree-added status role, live region or focus target on the slot or its wrapper. Scope the tree's input guards to the tree surface so authored sibling actions can handle their own input. Root loading retains its own status node. An empty loaded branch has neither disclosure nor empty feedback.

`useUiTreeView` coordinates focus recovery, the single tab stop and keyboard intent for the projected visible rows. Attach its root to the containing surface and the supplied ARIA attributes to the actual tree. Mark row content with the stable node key using `data-ui-tree-key`. The helper references the mounted end wrapper even when its content is empty, so an independently updated slot stays associated with the row. Backends own toolkit rendering, physical layout and native gesture translation. A user event reaches Core through the binding; toolkit result caches never replace the source.

Align `#end` metadata to the logical end of the row's label area. Keep it on one line at its intrinsic width. When the tree has native trailing affordances, reserve the native trailing space on every row so metadata aligns across branches and leaves. Leave the space out when the tree has no trailing affordances. Empty reserved space is decorative and has no pointer target.

Let the label shrink and ellipsize within the space left by the row controls and end metadata. Route label and row activation to `binding.activate(key)`. Use `binding.choose(key)` for checkbox selection and `binding.toggle(key, expanded)` for disclosure. In single selection, Core toggles a lazy row's expansion on label activation until its first successful load.

The core component emits load failures through its public `load-error` event. Applications handle feedback and retry through the hierarchy control.

Menu source status is passive on failure. Popup opening and accepted disclosure
requests let Core decide when to read or retry. Breadcrumb views present the
current binding's status and trail. Recovery actions are supplied by the
application.
