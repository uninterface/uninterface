# UiNotice

An inline message with meaning independent of announcement urgency.

## API

### Import

```ts
import { UiNotice } from '@uninterface/uninterface'
```

### Props

| Prop | Type | Default | Meaning |
| --- | --- | --- | --- |
| `binding` | [`UiNoticeBinding`](../types/UiNoticeBinding.md) | Omitted | Supplies the current notice delivery and owns its dismissal. |
| `kind` | [`UiNoticeKind`](../types/UiNoticeKind.md) | Delivery or `'info'` | info, success, warning, error or custom |
| `color` | [`UiThemeColor`](../types/UiThemeColor.md) | Delivery or neutral for custom | Custom kind only; omission is neutral. Standard kinds determine their own color. |
| `variant` | [`UiNoticeVariant`](../types/UiNoticeVariant.md) | Delivery or backend treatment | filled, outline or soft; omission uses the backend's less-solid default. |
| `title` | `string` | Delivery title | Visible message title; not a document heading |
| `announcement` | [`UiNoticeAnnouncement`](../types/UiNoticeAnnouncement.md) | Delivery or `'off'` | off, polite or assertive |
| `dismissible` | `boolean` | Delivery or `false` | Offer a backend-presented close control |
| `zOrder` | [`UiZOrder`](../types/UiZOrder.md) | Omitted | Outward stacking identity. [Stacking](../../guides/dynamic-z-order.md) |

### Slots

| Slot | Slot props | Use and fallback |
| --- | --- | --- |
| `default` | `{ feedback }` with resolved title, message, details and action labels, or undefined if there is no delivery | Body content. A bound delivery supplies the default message and details. |
| `icon` | None | Supplies decorative, noninteractive artwork. Without the slot, standard kinds use their semantic icon and custom has none. An explicitly empty slot suppresses the icon. |
| `actions` | `{ feedback }` with resolved title, message, details and action labels, or undefined if there is no delivery | Overrides the delivery actions with authored controls. |

### Events

| Event | Arguments | When it fires |
| --- | --- | --- |
| `dismiss` | `()` | Requests dismissal in standalone mode. Bound mode dismisses the current delivery before notifying. |

### Native listeners

| Listener or mode | Target | Behavior |
| --- | --- | --- |
| Supported DOM observations | Notice surface | Ordinary listeners on the notice surface observe native events that reach it. Actions in its slot or binding and the dismissal event have their own routes. |

### Strategies

| Strategy | Logical target | Effect and precedence |
| --- | --- | --- |
| [`UiButton` strategies](UiButton.md#strategies) | Bound delivery `button` nodes | Each delivery action resolves its own button treatment. Notice variant follows the explicit prop or delivery. |

## Usage

Include the notice’s meaning in its message text.

Core derives `role`, `aria-live` and `aria-atomic` from the announcement setting. Dismissal acceptance, retry, loading and lifetime belong to the business composition. Use the documented props and slots for customization.

Supply actions through the slot or a feedback binding. An `actions` attribute has no effect on the rendered notice.

```vue
<UiNotice
  v-if="showWarning"
  kind="warning"
  title="Changes have not been published"
  dismissible
  @dismiss="showWarning = false"
>
  Publish the changes when they are ready.
  <template #actions><UiButton @click="publish">Publish</UiButton></template>
</UiNotice>
```

For an unbound notice, without a handler, or when the owner declines the request, the notice and its content remain mounted and usable. Repeated requests are allowed. Changing `dismissible` to false removes the close affordance. The close control uses the localized core `close` message and does not submit an enclosing form. No Escape shortcut, timer, automatic hiding, dismissal persistence or implicit focus destination is provided. When removing the focused close/action control, the owner moves focus to a meaningful destination after the view updates. See the guide for a complete focus example.

Actions retain source and tab order, with backend-owned spacing and wrapping. Use the actions slot for operations such as Retry or Publish; routine dismissal uses `dismissible`. Ordinary UiButton actions default to the text variant, keeping actions integrated with the message without a persistent button fill or outline. An explicit button variant or an agreed regional uiButtonVariant strategy takes precedence. This default applies to buttons directly supplied in the actions slot (including fragments and native HTML wrappers), not buttons inside opaque custom components or the message body. It does not change button color, size, loading, or availability. Ordinary action buttons need no layout wrapper. Rich custom action compositions own their internal layout. Title-only notices do not reserve an empty message body.

Off is a static message with no live role. Polite uses role=status; assertive uses role=alert. Both announce complete updates. Severity never decides urgency. Keep the notice mounted before updating its content when reliable announcement is needed; initial insertion announcement depends on assistive technology. Use assertive sparingly. Action controls remain ordinary focusable controls; announcements never move focus.

Core validates meaning and announcement, and registers strategy target notice. Backend owns appearance, semantic DOM and action arrangement. `notice.v2` covers the complete notice view, including color, variants and icons. Core resolves standard colors (error → danger), validates custom colors against installed theme support, and rejects color on standard kinds. Unsupported kinds, colors and variants fail explicitly. Check static errors are not alerts, reactive polite/assertive role changes, retained slot identity, actionable recovery, declined and accepted dismissal, localized close labels, keyboard activation, long text and narrow/RTL action wrapping. See [feedback and details](../../guides/feedback-and-details.md).

## Stacking

`zOrder?: UiZOrder` requests outward stacking. See [dynamic stacking](../../guides/dynamic-z-order.md) for identity, scope, lifetime, backend rendering obligations and overlap checks.

For a row led by a text action, supporting backends align its leading content with the message column. Backends coordinate action insets and interaction feedback while preserving control height, operable targets and visible keyboard focus. Rows led by a non-text action retain boundary alignment. Icons/loading indicators keep their native internal spacing. Without enough space, containment of targets and focus takes precedence over exact content alignment. Custom action compositions own their internal alignment. Verify both LTR and RTL, wrapping, sizes and hover/focus in a browser.

## Routed feedback

`binding` accepts `target.bindings.notice` from createUiFeedbackTarget. Current delivered content supplies message/details/actions and presentation defaults; explicit notice props override corresponding defaults. Bound `dismissible` is honored when the local prop is absent. Default and actions slots receive `{ feedback }` and replace generated content/actions; icon behavior is unchanged. Core renders actual UiButtons for action descriptors. An inactive binding renders no view and releases direct core layout allocation without disposing the target. Unmount/remount preserves externally owned delivery state. Requires backend notice.binding.v1 in addition to existing notice capabilities. See [feedback routing](../../guides/feedback-routing.md) for lifecycle, reset, focus, localization and initial-announcement limits.
