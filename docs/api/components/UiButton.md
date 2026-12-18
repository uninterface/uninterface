# UiButton

An action the person can invoke. Business code supplies what it means, whether it is available, and what happens when invoked. The backend supplies its element structure, visual emphasis, focus treatment, and pointer/keyboard interaction.

Use [`UiToggleButton`](UiToggleButton.md) for a persistent on/off mode.

Use [`UiButtonGroup`](UiButtonGroup.md) to join related buttons while keeping their actions and models independent.

## API

### Import

```ts
import { UiButton } from '@uninterface/uninterface'
```

### Props

| Prop | Type | Default | Meaning |
| --- | --- | --- | --- |
| `type` | `'button' \| 'submit' \| 'reset'` | `'button'` | Ordinary action, submit, or reset the containing form; omit with a binding |
| `color` | [`UiThemeColor`](../types/UiThemeColor.md) | Omitted | Semantic theme color role: `primary`, `success`, `danger`, `warning`, `info`, `secondary`, or supported theme extensions |
| `variant` | [`UiButtonVariant`](../types/UiButtonVariant.md) | Omitted; strategy, contextual default, then backend default | Optional `filled`, `outline`, `neutral`, `soft`, `text`, or `icon` presentation; an explicit prop takes precedence over a regional variant strategy |
| `allowWhenReadonly` | `boolean` | `false` | Allows this action under a participating input frame’s readonly policy; never overrides disabled/loading, and reset remains blocked |
| `disabled` | `boolean` | `false` | Additional restriction on action availability |
| `loading` | `boolean` | `false` | Displays activity while keeping the label and preventing activation. The operation owner clears this state. Omit with a binding. |
| `form` | `string` | Omitted | Native form ID for submit/reset actions outside their form; bound actions require that matching [`UiForm`](UiForm.md) in the same application |
| `binding` | [`UiButtonBinding`](../types/UiButtonBinding.md) | Omitted | Read-only reactive configuration, state and invocation from a control |
| `zOrder` | [`UiZOrder`](../types/UiZOrder.md) | Omitted | Outward stacking identity. [Stacking](../../guides/dynamic-z-order.md) |

### Slots

| Slot | Slot props | Use and fallback |
| --- | --- | --- |
| `default` | None | Supplies the action label. Use meaningful text, including for icon-only buttons, and keep nested interactive controls outside the label. |
| `icon` | None | Supplies decorative artwork, usually [`UiIcon`](UiIcon.md). The backend owns its spacing and placement. The icon variant falls back to visible text when artwork is absent. |

### Events

| Event | Arguments | When it fires |
| --- | --- | --- |
| `click` | `(event: MouseEvent)` | Runs once for an available unbound action with the original event. `preventDefault()` cancels a native submit or reset. A bound action uses its binding, including native form dispatch when applicable. |

### Native listeners

| Listener or mode | Target | Behavior |
| --- | --- | --- |
| Pointer and keyboard listeners | Native button | Core owns role, type and availability. Use the declared click event for unbound activation and the binding for a bound action. |

### Strategies

| Strategy | Logical target | Effect and precedence |
| --- | --- | --- |
| [`uiControlSize`](../strategies/uiControlSize.md) | `button` | Requests a supported size. The backend supplies its default when no eligible request applies. |
| [`uiButtonVariant`](../strategies/uiButtonVariant.md) | `button` | Requests a treatment. An explicit variant prop takes precedence. |
| [`uiButtonWidth`](../strategies/uiButtonWidth.md) | `button` | Requests a width within the surrounding allocation and supported content mode. |

### Template refs

| Method | Signature | Behavior |
| --- | --- | --- |
| `focus` | `focus(): Promise<boolean \| null>` | Focuses the current mounted button. Returns `false` when the target is missing, disabled, loading or cannot receive focus. See [focus results](../../guides/controls.md#focus). |

## Usage

```vue
<UiButton color="success" :loading="approval.pending" @click="approval.submit()">Approve</UiButton>
<UiButton :binding="form.bindings.submitButton" color="primary">Save record</UiButton>
<UiButton color="danger" variant="outline" @click="remove">Delete</UiButton>
```

 Place in an application initialized with `createUiApplication`.

Use [`UiIcon`'s size prop](UiIcon.md) when an action needs a specific square icon box. The backend accommodates that box while applying its own padding and control size. A surrounding allocation must provide enough room for the icon and button. If the allocation is too small, the button can overflow and a clipping ancestor can hide it. The [width strategy](../strategies/uiButtonWidth.md) applies to eligible text-labelled buttons.

While an icon-only action loads, a centered activity indicator replaces the artwork without changing the button's width, height or accessible name. This works with default and explicit icon sizes. A content-sized button with a visible label may widen to show activity.

```vue
<UiButton variant="soft">
  <template #icon><UiIcon name="save" /></template>
  Save record
</UiButton>
<UiButton variant="icon">
  <template #icon><UiIcon name="delete" /></template>
  Delete record
</UiButton>
```

The icon variant visually hides the label while retaining it as the accessible name. It uses plain text or interpolations from the default slot as a native browser `title` hint unless a title is supplied. For labels rendered by opaque child components, provide `title` explicitly. `aria-label` supplies a hint fallback when direct slot text is unavailable. Native hint display on keyboard focus and touch depends on the browser. The icon artwork is hidden from assistive technology.

Focusing leaves activation to the user. An unbound button is unavailable while `loading || disabled`. The owner supplies loading state for asynchronous work and preserves the same button type throughout the operation.

UiButton supplies button semantics for ordinary, submit and reset actions. Caller-supplied `role` is ignored. Use `aria-label` or `aria-labelledby` to name the action. Attributes such as `href` or a toolkit-specific tag or destination have no navigation effect. Use [`UiLink`](UiLink.md) for navigation.

Inside UiInputFrame, buttons automatically join its surface and restrictions. Under readonly, activation is blocked unless allowWhenReadonly is true; reset remains blocked. Use the opt-in for actions compatible with unchanged readonly values, such as copying or information. It does not authorize value mutation. Core rechecks activation; authors remain responsible for callback behavior. Outside a readonly frame, the prop has no availability effect. The backend supplies a contextual text-action default after explicit/strategy requests and keeps visible action focus.

## Control binding

Pass `form.bindings.submitButton` or `form.bindings.resetButton` inside the matching `UiForm` to obtain role, activity and availability without manual pending expressions. The button understands the shared target contract, not the form's implementation. Generic producers can supply ordinary button bindings too. See [`UiButtonBinding`](../types/UiButtonBinding.md) for the complete interface, custom-producer example, association requirements, and lifecycle.

Bindings own type, loading and activation. Supplying local `type`, `loading` or `@click` with a binding throws, even if the values agree. Local `disabled` may tighten availability: effective disabled is `binding.loading || binding.disabled || disabled`. A local false cannot override either producer restriction. Content, color and variant remain independent. For external submit/reset buttons, set `form` to the matching UiForm ID. Core verifies the binding owner against that host; another control’s form is rejected. While the named UiForm is absent, the bound button is disabled. Without `form`, a form binding requires its matching logical ancestor and native containment. Ordinary callback bindings do not accept `form`. Core guards activation using live availability, so a request arriving before disabled markup rerenders cannot bypass the button check. The owner must still enforce its operation policy for every invocation path.

Native submit/reset bindings use the form event route only. Ordinary bindings may supply `activate`; the button invokes it without creating another busy state. Loading without a binding can observe an operation owned elsewhere; the button remains unavailable until that activity ends and all disabled restrictions are cleared.

## Color, treatment, and defaults

`color` names a theme role, never a literal CSS color. `primary` is the primary theme role, not a main-action flag. `accent` is an optional complementary-emphasis extension; availability depends on the installed theme's declared capabilities. `danger` communicates potentially destructive actions; `error` describes failed/invalid state elsewhere and is not a baseline theme color. Themes may map danger and error to the same palette. No color triggers confirmation, persistence, validation, or destructive behavior.

`variant` is an optional presentation choice, independent of color. [`UiButtonVariant`](../types/UiButtonVariant.md) defines all six values, including the icon variant's hidden-label meaning. All must work with every supported color. Variants do not express action importance.

Core preserves omitted presentation props. An explicit variant takes precedence over an agreed uiButtonVariant strategy; otherwise a composition may supply a contextual default before the backend chooses its own default. UiNotice supplies text for ordinary buttons directly authored in its actions slot, without reaching into custom components; size and color remain independent. The core recommends filled and the supporting backends ordinarily use it, subject to supported native application configuration. Color defaults independently. Removing an explicit variant restores the regional preference, contextual default, or backend default in that order. Concrete colors, interaction-state tones, geometry and toolkit mappings belong to the backend theme.

[`UiStrategy`](UiStrategy.md) supplies supported control-size preferences through the [query agreement protocol](../../contracts/strategy.md#queries-and-agreement). [uiButtonVariant](../strategies/uiButtonVariant.md) supplies regional button presentation preferences; color does not participate in strategy queries. Ordinary business compositions may omit `variant` and rely on backend defaults.

## Capability requirements

`actions.v1` covers the base action; `control.focus.v1` covers its asynchronous focus handle. Explicit `color` requires `button.color.v1` (consuming installed theme roles) and `theme.colors.v1` (six baseline roles); an extension also requires `theme.color.<name>.v1`; explicit `variant` requires `button.variant.v1` (all six treatments, independent of color). Declare those requirements in application/scenario manifests when used; core checks them at runtime as well. The icon slot requires `button.icon.v1`; regional variants require `strategy.button-variant.v1`. Bindings require core `button.binding.v1` and backend `button.loading.v1`. Supplying `loading`, including an explicit false, requires `button.loading.v1`. Reset requires backend `form.reset.v1`. Unknown colors/variants fail loudly, including literal CSS colors and `variant="full"`.

## Implementation obligations

Core selects the backend view and supplies the default action type. The backend must expose button semantics, prevent activation while loading or disabled, support native-equivalent Enter/Space activation, preserve a visible keyboard focus indicator, and place forwarded attributes/listeners on the actual action target even when it uses wrappers or a third-party component. A submit action must participate in [`UiForm`](UiForm.md)'s submission route. Backends must not invent a persistence or validation operation.

A backend can combine a decorative loading indicator with an adjacent visually hidden live status using localized `UiMessages.loading` text. Activity announcements should remain available while the action exposes busy state, and the action name stays unchanged. The backend chooses the indicator, sizes it to fit the button and honors reduced motion. Do not infer geometry or screen-reader conformance from DOM tests alone.

Backends report native reset through `UiForm` so core restores the accepted editing baseline rather than allowing an independent native reset. An ordinary button must never accidentally submit its containing form. Business callbacks still own authorization and operation semantics; visual availability is not authorization.

## Acceptance

An ordinary action invokes its handler without submitting; a submit action follows the form control; loading or disabled actions do neither. Verify all four loading/disabled combinations, recovery when loading ends, retained explicit restrictions, and live-state checks before rerender. Keyboard operation, accessible naming, and focus visibility must work with each backend.

Verify every supported theme color with all six treatments, independent omitted defaults, and reactive changes without remounting or losing focus. Verify decorative icon placement, retained hidden labels and reactive hints, including missing-icon visible-text fallback, regional preference/prop precedence and strategy blocking. Forwarded accessible names must reach the action target; invalid colors, variants and binding combinations must fail visibly. Tests may inspect toolkit-specific mappings inside a backend's own suite, while shared acceptance checks the behavior above.

Use browser and manual checks for computed appearance, keyboard operation, visible focus, announcements and color contrast. Simulated DOM results alone do not establish those properties.

In a read-only `UiInputFrame`, verify that Copy is blocked by default and works with `allowWhenReadonly`. Reset must remain blocked even with that opt-in. Disable the frame and verify that all actions are blocked, including Copy. See the [read-only action rules](#usage).

## Stacking

`zOrder?: UiZOrder` requests outward stacking. See [dynamic stacking](../../guides/dynamic-z-order.md) for identity, scope, lifetime, backend rendering obligations and overlap checks.

[uiButtonWidth](../strategies/uiButtonWidth.md) selects content/full width for standalone text-labelled buttons. Icon-only and parent-input-frame actions retain their geometry. Width fills only the space offered by the layout.

## Choosing presentation for a business action

Follow the [button action guidance](../../guides/button-actions.md): danger for destructive/removal actions, success/danger for explicit Yes/No decisions, primary/filled for an ordinary standalone or principal action, and primary/neutral for its companion. Destructive meaning takes precedence over an affirmative answer. These are composition choices using the existing independent props; bindings and omitted backend defaults do not infer action roles.

Neutral is a variant, not a new theme color: use color="primary" variant="neutral" for a companion such as Cancel. It retains a visible neutral boundary and label at rest, while the requested color informs interaction feedback. It does not mean secondary, disabled or icon-only. Exact colors and interaction-state treatments are backend-owned. Continue using danger/outline or danger/filled for destructive actions so their warning color is visible without hover.
