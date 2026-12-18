# UiSegmentedSelect

Selects one field value from a small set of joined, always-visible choices, with radio semantics. Place it inside an ordinary `UiField` with `group` omitted. See the [segmented selection guide](../../guides/segmented-selection.md).

## API

### Import

```ts
import { UiSegmentedSelect } from '@uninterface/uninterface'
```

### Props

| Prop | Type | Default | Meaning |
| --- | --- | --- | --- |
| `control` | [`UiEntryControl`](../types/UiEntryControl.md)`<unknown>` | Required | Owner-supplied flat static or asynchronous choices |
| `disabled` | `boolean` | `false` | Additional restriction, combined with field/source availability |
| `autoLoad` | `boolean` | `true` | Load on mount, source replacement or enabling autoLoad |
| `orientation` | `'vertical' \| 'horizontal'` | horizontal | Joined segments along the specified axis |
| `zOrder` | [`UiZOrder`](../types/UiZOrder.md) | Omitted | Shared outward stacking specification |

### Slots

None.

### Events

| Event | Arguments | When it fires |
| --- | --- | --- |
| `load-error` | `(error: Error, context:` [`UiBranchLoadErrorContext`](../types/UiBranchLoadErrorContext.md)`)` | Reports each current failed load or refresh of the attached source, including programmatic operations. [`UiBranchLoadErrorContext`](../types/UiBranchLoadErrorContext.md) carries the parent key when a branch failed. The root context is empty. [Owner observation](../../guides/loading.md#handle-failed-source-attempts) |

### Native listeners

| Listener or mode | Target | Behavior |
| --- | --- | --- |
| Supported DOM observations | Rendered group | Ordinary bubbling listeners target the group. The adapter retains radio semantics, roving focus and option selection. Observe the field for draft changes. |

### Strategies

| Strategy | Logical target | Effect and precedence |
| --- | --- | --- |
| [`uiControlSize`](../strategies/uiControlSize.md) | `selection-editor` | The backend resolves supported sizes and uses its default when no eligible request applies. Labels and feedback follow the owning [`UiField`](UiField.md#strategies). |

### Template refs

| Method | Signature | Behavior |
| --- | --- | --- |
| `focus` | `focus(): Promise<boolean \| null>` | Addresses the current mounted target. A missing, disabled or unattainable target returns `false`. See [focus results](../../guides/controls.md#focus). |

## Usage

```vue
<UiField :field="period" label="Period">
  <UiSegmentedSelect :control="periods" />
</UiField>
```

Raw field input is `string | undefined`; a codec may translate it to typed business data. An empty string is a legitimate key. Undefined means no selection. Re-activating the selected segment does not clear it. The field owns the selected value. Use [`load-error`](#events) to observe failed source attempts. Entries supply key, label, optional description and disabled state; nested structures and entry-owned selection scopes are rejected. Rich entry content uses its text fallback.

An [entry item](../types/UiEntry.md) can supply a segment `color`.
The backend decides whether the role is also visible before selection.
Omitting `color` has the same appearance as `primary` in every state, including hover and validation.
This accepts the same
[theme roles](../types/UiThemeColor.md) as UiButton, including supported
extensions. Changing a role preserves the selection and field validation.

A template ref exposes `focus(): Promise<boolean | null>`. Focus goes to the selected enabled option, otherwise the first enabled option, otherwise the named group/status container. Disabled views cannot be focused through this handle. Attributes and listeners target the group rather than every option.

Tab enters/leaves the group; arrow keys move focus and select with wrapping and disabled skipping; Space selects. Horizontal arrows follow text direction. Selection changes call field.set and validation. Only leaving the whole group triggers blur validation. Required annotations do not install business validation.

The [choice-group rules](../../guides/choice-groups.md) govern source ownership, validation, retained missing/disabled choices, explicit recovery, codecs and reset. Loading/failure never clears the selection or establishes field invalidity. No built-in clear/retry action is supplied. A deliberate business operation can set undefined. Consumers dispose entry controls and their owning form session. The enclosing field must not use `group`; grouped placement is rejected. The backend owns the internal radio-group name, option names and feedback associations.

The joined selection surface fills the allocated control width by default. Segments share available space subject to readable label widths; vertical orientation fills the width without claiming extra height. Segment boundaries and selected-state treatment follow the backend’s design language; individual borders and persistent selected fill are not required. Backends own native sizing, theme, disabled/selected/focus states and concrete markup. Choices stay visible without a popup; if their combined width exceeds the allocation, the local strip scrolls horizontally and focused options remain reachable. A vertical arrangement is also supported. Prefer short labels and a genuinely small set; use UiRadioGroup for extended descriptions or UiSelect for larger sets. No automatic component replacement or fixed option-count cutoff is implied.

Core uses the shared choice view binding and independent static backend `UiSegmentedSelect.vue` import. Requires `input.segmented-select.v2` and `control.focus.v1` at setup, even before entries load. The v2 contract includes [segment colors](../../guides/segmented-selection.md#segment-colors) even when all items use the default role. Backends adapt compatible native choice controls or supply their own joined radio presentation. Native visuals may differ; no common sliding animation is required.

Observable verification: codec round trips; empty/undefined keys; selected reactivation; disabled/source guards; retained selections; validation/focus/reset; separate mounted radio names; native sizing and query barriers; dark mode and RTL; and narrow allocations without page overflow. Automated DOM tests establish wiring and state, while actual keyboard, focus paint and scrolling geometry require browser verification.

An integrated label must stay clear of visible choices even without a selection. Field focus follows the radios; UiField retains validation feedback ownership. Coordinate label and control height budgets. Descriptions, larger text, vertical choices and local scrollbars may require more height. Concrete integrated-label support belongs in backend documentation.

## Ordinary field presentation

UiSegmentedSelect is one composite selection editor, like UiSelect, rather than a UiField group. Its overall label follows ordinary field-label strategies, including beside on supporting backends and above on mobile when requested. It is not subject to the checkable-control beside-label invariant; segment captions are options inside the surface. Backend radio-group semantics do not require an outer fieldset, legend or author-declared group.

Clicking the field label focuses the selected enabled segment, then the first enabled segment, then the named composite fallback when no candidate is available. It must not select a value or bypass disabled state. Hidden preserves the composite's accessible name. Preserve requiredness on the internal radiogroup, per-option names, help/error associations, arrow-key selection, draft and focus across label and responsive changes. Backend views provide the actual label/focus integration; consumers supply only the ordinary field and entry control.

Wrap UiSegmentedSelect in an ordinary [`UiField`](UiField.md) without `group`. [`UiRadioGroup`](UiRadioGroup.md) and [`UiCheckboxGroup`](UiCheckboxGroup.md) still require it. Verify omission works, explicit group is rejected, and changing label strategies retains editor identity and selection. See the [usage guide](../../guides/segmented-selection.md).
