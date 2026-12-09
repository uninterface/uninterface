# UiFeedbackAction

Button descriptor for a feedback message. Local disabled can only tighten availability. Native form bindings retain their ownership/association requirements. Core renders actual UiButtons. Inline notices use their message-aligned recovery row; toast/notification targets use the same backend-private FooterActions arrangement as modal/drawer/popover actions. Notice text-variant defaults apply. Use the actions slot for icons, rich labels, focus refs, zOrder and arbitrary button attributes. Verify disabled/loading live guards, manual callbacks, bound invocation and native form routing.

## API

### Import

```ts
import type { UiFeedbackAction } from '@uninterface/uninterface'
```

### Declaration

```ts
import type {
  UiButtonBinding,
  UiButtonVariant,
  UiTextSource,
  UiThemeColor,
} from '@uninterface/uninterface'

export type UiFeedbackAction = {
  key: string
  label: UiTextSource
  color?: UiThemeColor
  variant?: UiButtonVariant
  disabled?: boolean
  form?: string
} & (
  | {
      binding: UiButtonBinding
      onClick?: never
      type?: never
      loading?: never
    }
  | {
      binding?: never
      onClick?: (event: MouseEvent) => void
      type?: 'button' | 'submit' | 'reset'
      loading?: boolean
    }
)
```

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `key` | `string` | Stable identity unique among actions in this message. |
| `label` | [`UiTextSource`](UiTextSource.md) | Localizable accessible and visible name of the action. |
| `color` | [`UiThemeColor`](UiThemeColor.md) | Optional semantic color treatment. |
| `variant` | [`UiButtonVariant`](UiButtonVariant.md) | Optional button treatment. |
| `disabled` | `boolean` | Optional. Additional view-level restriction on the action. |
| `form` | `string` | Optional. ID of the associated native form for a submit or reset action. |
| `binding` | [`UiButtonBinding`](UiButtonBinding.md) | Required for a bound action. Omit manual `onClick`, `type` and `loading` when supplied. |
| `onClick` | `(event: MouseEvent) => void` | Optional. Manual ordinary-click callback. Available for a manual action. |
| `type` | `"button" \| "submit" \| "reset"` | Optional. Native button behavior for a manual action. |
| `loading` | `boolean` | Optional. Pending activity state for a manual action. |

## Usage

See [feedback routing](../../guides/feedback-routing.md) for ownership, complete examples and observable acceptance.

Text sources can update the visible action label without replacing its delivery. See [feedback text and actions](../../guides/feedback-routing.md#content-translations-and-actions).

Supply a binding or the manual activation, type and loading fields. TypeScript and UiButton enforce their mutual exclusivity.
