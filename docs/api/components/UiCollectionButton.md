# UiCollectionButton

A specialized [UiButton](UiButton.md) for the actions slot of [UiCollectionView](UiCollectionView.md).  It reuses UiButton rather than adding a second action engine. No action key is required; use ordinary Vue keys in repeated declarations.

## API

### Import

```ts
import { UiCollectionButton } from '@uninterface/uninterface'
```

### Props

| Prop | Type | Default | Meaning |
| --- | --- | --- | --- |
| `binding` | [`UiButtonBinding`](../types/UiButtonBinding.md) | Omitted | Borrows the action state and activation from UiButtonBinding. |
| `disabled` | `boolean` | Binding or `false` | Adds an availability restriction. |
| `loading` | `boolean` | Binding or `false` | Adds a pending restriction and loading treatment. |
| `color` | [`UiThemeColor`](../types/UiThemeColor.md) | Omitted | Semantic color request for the delegated button. |
| `type` | `'button' \| 'submit' \| 'reset'` | `'button'` unbound | Native button type for an unbound action. |
| `form` | `string` | Omitted | Associates a native action with the named form. |
| `variant` | [`UiButtonVariant`](../types/UiButtonVariant.md) | Omitted | Explicit button treatment. A non-icon variant takes precedence over collection strategies. |
| `defaultVariant` | [`UiButtonVariant`](../types/UiButtonVariant.md) | Backend text or native icon treatment | Ordinary action treatment used under the bordered collection presentation. |
| `presentation` | `'text' \| 'icon' \| 'icon+text'` | Collection action content mode | Overrides the collection action content mode. |
| `zOrder` | [`UiZOrder`](../types/UiZOrder.md) | Omitted | Outward stacking identity. [Stacking](../../guides/dynamic-z-order.md) |

### Slots

| Slot | Slot props | Use and fallback |
| --- | --- | --- |
| `default` | None | Supplies the label, including the accessible name in icon mode. |
| `icon` | None | Supplies action artwork. Missing or empty icon output falls back to the text label. |

### Events

| Event | Arguments | When it fires |
| --- | --- | --- |
| `click` | `(event: MouseEvent)` | Relays an eligible unbound [UiButton](UiButton.md) click synchronously. `preventDefault()` cancels the native form default. Bound actions reject a competing `@click` or `@click.once`. |

### Native listeners

| Listener or mode | Target | Behavior |
| --- | --- | --- |
| Supported DOM observations | [Button target](UiButton.md#native-listeners) | The [UiButton target](UiButton.md#native-listeners) receives forwarded native listeners. Use the component click event for unbound activation. |

### Strategies

| Strategy | Logical target | Effect and precedence |
| --- | --- | --- |
| [`uiCollectionActionVariant`](../strategies/uiCollectionActionVariant.md) | Delegated `button` | Controls the collection action treatment. An explicit non-icon variant takes precedence. The content mode determines icon treatment and fallback. |
| [UiButton strategies](UiButton.md#strategies) | Delegated `button` | The button resolves size, variant and applicable width in the collection action context. |

### Template refs

| Method | Signature | Behavior |
| --- | --- | --- |
| `focus` | `focus(): Promise<boolean \| null>` | Addresses the current mounted target. A missing, disabled or unattainable target returns `false`. See [focus results](../../guides/controls.md#focus). |

## Usage

Content mode determines whether the label, icon or both are visibly rendered. Icon mode retains an accessible label and native hint. Use plain text for the label or a meaningful `aria-label` when a child component renders opaque content.

Content mode and surface treatment are independent. The backend chooses the default surface when no strategy answers. Soft/text strategies can override contextual defaults. An explicit icon variant leaves the collection content mode in effect. Bound type, loading and activation remain producer-owned. Local disabled can tighten availability, and a binding cannot be combined with a click handler.

Use `v-if` for business applicability/visibility; a disabled binding does not hide the button. Dynamic changes are reactive. Label content need not contain a record identifier; an explicit aria-label can add that context without making the visible action verbose.

Core inherits collection presentation and delegates to UiButton; backend buttons own native rendering, focus and accessibility. The collection automatically supplies the table actions column and chosen card action region (`cardActionPlacement="footer"` or `"top-end"`). Verify all three modes, fallback without an icon, visible versus disabled distinctions, one invocation per click, retained accessible names and loading/live-disabled guards.

## Stacking

`zOrder?: UiZOrder` requests outward stacking. See [dynamic stacking](../../guides/dynamic-z-order.md) for identity, scope, lifetime, backend rendering obligations and overlap checks.
