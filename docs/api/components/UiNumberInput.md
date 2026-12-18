# UiNumberInput

An editable number with increment and decrement actions.  Place it inside a [`UiField`](UiField.md) whose [field control](../functions/createUiFieldControl.md) uses [createUiNumberCodec](../functions/createUiNumberCodec.md). The same field owns typed and stepped drafts, validation, reset and submission.

## API

### Import

```ts
import { UiNumberInput } from '@uninterface/uninterface'
```

### Props

| Prop | Type | Default | Meaning |
| --- | --- | --- | --- |
| `step` | `number` | `1` | Positive amount to add or subtract in the codec's value units. Defaults to 1. Must fit the codec's precision. For `scale: 2`, a step of 25 changes the displayed value by 0.25. |
| `variant` | `'stack' \| 'split'` | `'stack'` | `'stack'` (default) stacks increase above decrease at the trailing edge. `'split'` puts decrease at the leading edge and increase at the trailing edge. Positions follow the reading direction. |
| `readonly` | `boolean` | `false` | Allows focus and inspection and prevents editing and stepping. |
| `disabled` | `boolean` | `false` | Makes the editor and actions unavailable. Restrictions from the field and form operation also apply. |
| `zOrder` | [`UiZOrder`](../types/UiZOrder.md) | Omitted | Optional [`UiZOrder`](../types/UiZOrder.md) for the whole input frame. See [dynamic stacking](../../guides/dynamic-z-order.md). |

### Slots

None.

### Events

None.

### Native listeners

| Listener or mode | Target | Behavior |
| --- | --- | --- |
| Supported DOM observations | Text editor with spinbutton semantics | Listeners target the actual text editor with spinbutton semantics. It forwards the native events described for [`UiTextInput`](UiTextInput.md#native-listeners). Preventing an unmodified ArrowUp/ArrowDown event cancels the corresponding step. The frame and step buttons retain independent targets. |

### Strategies

| Strategy | Logical target | Effect and precedence |
| --- | --- | --- |
| [`uiControlSize`](../strategies/uiControlSize.md) | Built-in `input-frame`, `text-editor` and step `button` nodes | Each participant resolves supported sizes. Step buttons retain explicit text treatment and internal width restrictions. |
| [`UiField` strategies](UiField.md#strategies) | Owning `field` | Associated labels and feedback follow the owning field. |

### Template refs

| Method | Signature | Behavior |
| --- | --- | --- |
| `focus` | `focus(): Promise<boolean \| null>` | Addresses the current mounted target. A missing, disabled or unattainable target returns `false`. See [focus results](../../guides/controls.md#focus). |

## Usage

Extra input attributes such as `placeholder` reach the text editor.

The codec's bounds, sign constraint, and precision must allow at least one value. `UiNumberInput` throws a `RangeError` when creating the step policy for an empty interval. For example, with two fractional digits, bounds of 0.001–0.009 leave no permitted value. An interval with exactly one representable value is valid.

## Interaction

- Type a localized decimal or use the buttons or the Up and Down arrow keys. Tabbing enters the editor once. The buttons remain available to pointer, touch and assistive technology.
- A blank draft starts at zero, or the closest permitted value when zero falls outside the codec's bounds. Either direction can establish this starting value. A nonblank draft that the codec cannot parse stays visible and the step actions are unavailable while it is being corrected.
- A step adds to or subtracts from the codec's parsed value. Values between steps are valid if the codec accepts them. An action that would cross a bound lands on the closest value at that bound the codec can represent at its precision. At that limit the action in that direction is unavailable. A step that cannot be represented exactly is unavailable.
- Moving within the editor and its actions keeps the field engaged. Leaving the control validates it through the ordinary field lifecycle.

The editor exposes spinbutton semantics, localized action names, the current parsed value when available, configured bounds, and the field's name, help and errors. Use a Core version that exports `UiNumberInput` and a backend that provides `input.number.v1` for both placements. Both placements rely on the backend's [`control.focus.v1`](../../contracts/capability.md#control-focus) capability through the existing input-frame, text-input and button views. Glyphs, value alignment and styling belong to the backend.

See [Edit numbers and monetary amounts](../../guides/number-and-money.md#add-step-actions) for an example. Verify keyboard and pointer changes, invalid draft retention, exact localized steps, both boundaries, reset and submitted values. Check the accessible name and value and live changes to readonly and disabled.
