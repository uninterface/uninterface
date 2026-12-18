# UiRadioGroup

Edits one choice in one field. Use it inside `UiField group`. The field codec translates `string | undefined` input to business data. See the [choice groups guide](../../guides/choice-groups.md).

## API

### Import

```ts
import { UiRadioGroup } from '@uninterface/uninterface'
```

### Props

| Prop | Type | Default | Meaning |
| --- | --- | --- | --- |
| `control` | [`UiEntryControl`](../types/UiEntryControl.md)`<unknown>` | Required | Business-owned static or asynchronous choice source |
| `disabled` | `boolean` | `false` | Additional restriction; combines with field/control state |
| `autoLoad` | `boolean` | `true` | Load on initial mount, source replacement while enabled, or enabling autoLoad |
| `orientation` | `'vertical' \| 'horizontal'` | vertical | Vertical choices or horizontal wrapping flow; backend owns spacing |
| `zOrder` | [`UiZOrder`](../types/UiZOrder.md) | Omitted | Outward stacking identity. [Stacking](../../guides/dynamic-z-order.md) |

### Slots

None.

### Events

| Event | Arguments | When it fires |
| --- | --- | --- |
| `load-error` | `(error: Error, context:` [`UiBranchLoadErrorContext`](../types/UiBranchLoadErrorContext.md)`)` | Reports each current failed load or refresh of the attached source, including programmatic operations. [`UiBranchLoadErrorContext`](../types/UiBranchLoadErrorContext.md) carries the parent key when a branch failed. The root context is empty. [Owner observation](../../guides/loading.md#handle-failed-source-attempts) |

### Native listeners

| Listener or mode | Target | Behavior |
| --- | --- | --- |
| Supported DOM observations | Rendered group | Ordinary bubbling listeners target the rendered group. The managed options own Tab order and selection. Observe the field draft for selection and use `focusout` for bubbled focus departure. |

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
<UiField :field="selection" group label="Choices">
  <UiRadioGroup :control="choices" />
</UiField>
```

The field owns selection; flat entry sources supply candidates. See [choice values and codecs](../../guides/choice-groups.md#values-and-codecs) for supported entries and source ownership. Observe source failure through `load-error`.

Tab enters/leaves the group; arrows move and select, wrapping past disabled choices; Space selects. Re-activating the selected radio does not clear it. Undefined is no selection; the empty string is a legitimate key.

Eligible changes validate; an enabled choice can replace a disabled selected radio. See [group interaction and validation](../../guides/choice-groups.md#interaction-and-presentation).

Retain missing and disabled selections through source changes. Follow [availability and repair rules](../../guides/choice-groups.md#availability-and-retained-selections) for loading, retry, clearing and explicit obsolete-value correction.

A template ref exposes `focus(): Promise<boolean | null>`, using the [shared focus contract](../../guides/controls.md#focus). Focus the selected enabled choice, otherwise the first enabled choice. With no operable choice, focus the named group/status container. Effective disabling prevents the request. Attributes and listeners target the semantic group; they are not copied to every option, and reserved bindings cannot be overridden.

Core owns selection guards, parsing and validation. Backends own native controls, group/option naming, descriptions, field feedback associations, source state, visible retained values, keyboard handling and verified focus. On failed form submission, an invalid radio field receives focus on its selected enabled option, or its first enabled option when no enabled selection exists. The group remains a fallback when no option is usable. They must isolate radio names between mounts and restore group focus when a focused option is removed. Backend modules are statically imported and require `input.radio-group.v1` and `control.focus.v1`.

See [choice-group verification](../../guides/choice-groups.md#verification) for value retention, accessible interaction and reset checks.

Failed submission focuses the selected enabled radio or the first enabled option when possible. See [choice-group focus recovery](../../guides/choice-groups.md#interaction-and-presentation) for fallback naming, focusability and indicators.

## Stacking

`zOrder?: UiZOrder` requests outward stacking. See [dynamic stacking](../../guides/dynamic-z-order.md) for identity, scope, lifetime, backend rendering obligations and overlap checks.

## Label presentation

The group title stays visible and each option keeps its adjacent label. See [checkable label presentation](../../guides/design-principles.md#checkable-control-labels) for defaults, alignment and retained interaction.
