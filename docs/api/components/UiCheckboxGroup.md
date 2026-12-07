# UiCheckboxGroup

Edits membership in a set of choices in one field. Import from `@uninterface/uninterface`; use inside `UiField group`. Raw input is `string[]`, translated to business data by the field codec. See the [choice groups guide](../../guides/choice-groups.md).

## API

### Props

| Prop | Type | Default | Meaning |
| --- | --- | --- | --- |
| `control` | `UiEntryControl<unknown>` | Required | Business-owned static or asynchronous choice source |
| `disabled` | `boolean` | `false` | Additional restriction; combines with field/control state |
| `autoLoad` | `boolean` | `true` | Load on initial mount, source replacement while enabled, or enabling autoLoad |
| `orientation` | `'vertical' \| 'horizontal'` | vertical | Vertical choices or horizontal wrapping flow; backend owns spacing |
| `zOrder` | `UiZOrder` | Omitted | Outward stacking identity. [Stacking](../../guides/dynamic-z-order.md) |

### Slots

None.

### Events

| Event | Arguments | When it fires |
| --- | --- | --- |
| `load-error` | `(error: Error, context: UiBranchLoadErrorContext)` | Reports each current failed load or refresh of the attached source, including programmatic operations. [UiBranchLoadErrorContext](../types/UiBranchLoadErrorContext.md) carries the parent key when a branch failed. The root context is empty. [Owner observation](../../guides/loading.md#handle-failed-source-attempts) |

### Native listeners

| Listener or mode | Target | Behavior |
| --- | --- | --- |
| Supported DOM observations | Rendered group | Ordinary bubbling listeners target the rendered group. The managed options own Tab order and selection. Observe the field draft for membership changes and use `focusout` for a DOM focus departure that bubbles through the group. |

### Strategies

| Strategy | Logical target | Effect and precedence |
| --- | --- | --- |
| [`uiControlSize`](../../strategies/uiControlSize.md) | `selection-editor` | The backend resolves supported sizes and uses its default when no eligible request applies. Labels and feedback follow the owning [UiField](UiField.md#strategies). |

### Template refs

| Method | Signature | Behavior |
| --- | --- | --- |
| `focus` | `focus(): Promise<boolean \| null>` | Addresses the current mounted target. A missing, disabled or unattainable target returns `false`. See [focus results](../../guides/controls.md#focus). |

## Usage

```vue
<UiField :field="selection" group label="Choices">
  <UiCheckboxGroup :control="choices" />
</UiField>
```

The field control owns the selected value. Use [`load-error`](#events) to observe failed source attempts. Flat item entries supply key, label, description and disabled state; structural groups/separators/submenus are rejected. Rich content falls back to text, and navigation metadata does not activate links. Entry selection scopes cannot compete with the field.

Tab visits each enabled checkbox; Space toggles only that member. Empty selection is []; duplicate keys are rejected. Membership is unordered. Configure the field comparison described in the guide so reordered equivalent membership is clean.

Each eligible change calls field.set followed by validation; leaving the whole group validates. Focus movement inside the group does not independently trigger blur validation. Required annotation does not install a rule. Business validation owns limits and eligibility. Disabled selected members stay selected; disabled checkbox members cannot be directly removed, while an enabled radio choice can replace a disabled selection.

Retain missing selected values with last known labels or raw keys, showing “Not in current choices” only for ready results. Loading/failure/empty results do not erase selection or establish field invalidity. Candidate interaction waits for ready results. Source status is separate from field feedback. There is no automatic retry or built-in clear/remove action; business compositions supply recovery and explicit obsolete-value repair. autoLoad=false requires an explicit control.load(). clear() leaves the source idle. See the guide for complete ownership and repair obligations.

A template ref exposes `focus(): Promise<boolean | null>`, using the [shared focus contract](../../guides/controls.md#focus). Focus the first enabled choice. With no operable choice, focus the named group/status container. Effective disabling prevents the request. Attributes and listeners target the semantic group; they are not copied to every option, and reserved bindings cannot be overridden.

Core owns selection guards, parsing and validation. Backends own native controls, group/option naming, descriptions, field feedback associations, source state, visible retained values, keyboard handling and verified focus. They must isolate radio names between mounts and restore group focus when a focused option is removed. Backend modules are statically imported and require `input.checkbox-group.v1` and `control.focus.v1`.

Acceptance: codec round trips and submitted business values; missing/disabled selections survive refresh; failed sources cannot commit stale candidates; empty values remain distinct; keyboard and focus semantics; reset/accept; and named feedback. Browser verification is required for pointer/keyboard operability and visible focus; DOM checks alone do not establish it.

Failed submission uses the same option-first focus policy without changing selection. The named group/status container is a fallback only when no option is usable; its temporary tabindex is removed on blur. Options retain native focus indicators and field-feedback associations; fallback containers use the backend’s common focus-visible treatment without an extra ordinary group Tab stop. See [choice-group focus](../../guides/choice-groups.md#interaction-and-presentation).

## Stacking

`zOrder?: UiZOrder` requests outward stacking. See [dynamic stacking](../../guides/dynamic-z-order.md) for identity, scope, lifetime, backend rendering obligations and overlap checks.

## Label presentation

Labels and group headings remain visible even under `uiFieldLabels('hidden')`. Individual option labels stay beside their controls. Standalone checkbox/switch labels are adjacent except with the explicitly selected separated arrangement. [uiCheckablePresentation](../../strategies/uiCheckablePresentation.md) selects flushed, control-aligned or separated placement; omission uses `adapt`. Backends own native markup, responsive stacking and logical-direction alignment. Changes preserve the control, value, focus and label activation. See the [shared principles](../../guides/design-principles.md#checkable-control-labels).
