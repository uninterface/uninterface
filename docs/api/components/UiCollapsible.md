# UiCollapsible

A labeled expandable content region.  Expansion belongs either to the caller's boolean v-model or to a target-specific binding. It does not imply a document heading or a visually joined accordion group.

## API

### Import

```ts
import { UiCollapsible } from '@uninterface/uninterface'
```

### Props

| Prop | Type | Default | Meaning |
| --- | --- | --- | --- |
| `label` | `string` | Omitted | Nonempty visible toggle text when no summary slot is supplied |
| `modelValue` | `boolean` | Required when controlling expansion directly | Controlled expansion through [v-model](#events). |
| `binding` | [`UiCollapsibleBinding`](../types/UiCollapsibleBinding.md) | Omitted | Alternative owner of expansion and user request routing |
| `disabled` | `boolean` | `false` | Prevent user toggling; can only tighten binding availability |
| `lazy` | `boolean` | `false` | Defer first content mount until expanded |
| `color` | [`UiThemeColor`](../types/UiThemeColor.md) | Omitted | Optional semantic color request; ignored when the backend does not support collapsible color |
| `zOrder` | [`UiZOrder`](../types/UiZOrder.md) | Omitted | Outward stacking identity. [Stacking](../../guides/dynamic-z-order.md) |

> **Expansion ownership.** Supply either `modelValue` or `binding`. With a binding, omit the `update:modelValue` listener as well.

### Slots

| Slot | Slot props | Use and fallback |
| --- | --- | --- |
| `summary` | `{ readonly expanded: boolean; readonly disabled: boolean }` | Replaces the visible label inside the managed disclosure trigger. Use meaningful noninteractive content. The label prop supplies fallback text. |
| `default` | None | Body content. Lazy mode waits until the first expansion to mount it. |

### Events

| Event | Arguments | When it fires |
| --- | --- | --- |
| `update:modelValue` | `(expanded: boolean)` | Requests a different expansion when enabled. The supplied prop remains authoritative. Bound disclosure uses the binding. |

### Native listeners

| Listener or mode | Target | Behavior |
| --- | --- | --- |
| Supported DOM observations | Disclosure container | Ordinary bubbling DOM events can be observed on the disclosure container. Use authored descendants for element-specific behavior. The managed summary owns activation and expansion. |

### Strategies

None.

## Usage

Provide either v-model or binding. Combining a binding with modelValue or an update:modelValue listener is an error. The standalone update:modelValue event requests a boolean state; an owner may decline it by leaving the value unchanged. A bound component routes requests only through the binding. Programmatic owner changes remain effective when the view is disabled, including automatic collapse when another key opens.

Color is optional presentation. Omission retains native defaults. A backend declaring `collapsible.color.v1` consumes the installed theme's semantic roles; supported backends validate the requested role normally. Without that capability, core ignores the color request before theme support validation and passes no effective color to the view. This also prevents undeclared native color attributes from accidentally selecting backend-specific behavior. There is no fallback to another role, expansion policy, or validation state.

Concrete color mappings and support are documented by the selected backend.

Color treatment and which states show it belong to the backend. Summary badges and nested controls keep their own explicit color requests. For example, `<UiCollapsible v-model="expanded" label="Delivery" color="info">…</UiCollapsible>` is valid on every backend; it does not guarantee a visible color difference on every backend. An application needing guaranteed support can explicitly require `collapsible.color.v1` in its capability requirements. See [theme colors](../../guides/theme-colors.md).

The summary slot lives inside the backend-owned toggle. Its rendered text supplies the accessible name, including when it is rendered through an opaque business component. Keep buttons, links and other interactive widgets outside the toggle.

```vue
<UiCollapsible v-model="expanded" lazy>
  <template #summary>
    <span>Billing information</span>
    <UiBadge color="warning">Incomplete</UiBadge>
  </template>
  <BillingInformation />
</UiCollapsible>
```

Root attributes/listeners target the backend's root wrapper. No imperative handle or headingLevel prop is provided. The backend supplies the operable toggle, expansion indicator, focus treatment, accessible expanded/content associations and native motion. Native summary elements or role=button elements are valid adaptations; consumers should not depend on one DOM tag.

Collapsed content is hidden from interaction and retained after mounting. Lazy content remains mounted after its first expansion. Native exit motion may briefly display the closing surface, but its content is already inert. Hiding never disposes controls or suspends validation, timers or business work. Reveal a section and await Vue rendering before focusing an invalid field. If business code hides currently focused content, it must restore focus to a meaningful visible destination.

Core owns request validation and retention; backends adapt native presentation without a competing expansion owner. Strategy target `collapsible`; backend capability `collapsible.v1`; bindings use core `collapsible.binding.v1`. See [`UiCollapsibleBinding`](../types/UiCollapsibleBinding.md), [createUiExpansionControl](../functions/createUiExpansionControl.md) and the [panels guide](../../guides/panels.md).

Verify controlled denial, disabled and live owner changes, summary naming/scoped state, no implicit headings, lazy mounting, retained draft identity, binding conflicts, multiple-view synchronization and owner disposal. Browser checks must verify Enter/Space, hidden-focus exclusion, native motion, narrow/RTL layouts and visible focus.

## Stacking

`zOrder?: UiZOrder` requests outward stacking. See [dynamic stacking](../../guides/dynamic-z-order.md) for identity, scope, lifetime, backend rendering obligations and overlap checks.
