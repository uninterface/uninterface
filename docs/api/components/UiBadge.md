# UiBadge

A passive text label for a status, category or count.

## API

### Import

```ts
import { UiBadge } from '@uninterface/uninterface'
```

### Props

| Prop | Type | Default | Meaning |
| --- | --- | --- | --- |
| `color` | [`UiThemeColor`](../types/UiThemeColor.md) | `'secondary'` | Semantic badge color. Include status meaning in text. |
| `variant` | [`UiBadgeVariant`](../types/UiBadgeVariant.md) | Backend treatment | Badge surface treatment from the backend theme. |
| `zOrder` | [`UiZOrder`](../types/UiZOrder.md) | Omitted | Outward stacking identity. [Stacking](../../guides/dynamic-z-order.md) |

### Slots

| Slot | Slot props | Use and fallback |
| --- | --- | --- |
| `default` | None | Visible text for the status, category or count. |

### Events

None.

### Native listeners

| Listener or mode | Target | Behavior |
| --- | --- | --- |
| Supported DOM observations | Passive marker | Pointer listeners observe the passive marker, with the original event. A caller role or tabindex cannot turn it into an action or a Tab stop. Compose a named interactive element when activation is required. |

### Strategies

| Strategy | Logical target | Effect and precedence |
| --- | --- | --- |
| [`uiControlSize`](../strategies/uiControlSize.md) | `badge` | The backend resolves supported sizes and uses its default when no eligible request applies. |

## Usage

`color?: UiThemeColor` defaults to secondary. The default slot supplies its visible text; include the meaning in words, not color alone. Attributes target the badge root. No events, methods, dismissal, click action, automatic live role or overlay positioning are provided. Counts should include context in the surrounding text or label. Use UiButton for an action.

A native root click listener can observe a pointer event. The listener preserves the native event and leaves the badge passive in sequential keyboard navigation.

Toolkit attributes such as `closable` and `model-value` have no effect on dismissal or visibility. The author controls whether the badge is rendered.

`variant?: UiBadgeVariant` selects `filled`, `soft`, or `outline` independently
of color. Omit it for the backend's default treatment.

```vue
<UiBadge color="warning" variant="soft">Waiting</UiBadge>
<UiBadge color="warning" variant="outline">Waiting</UiBadge>
```

Core validates the color and variant and registers the badge strategy target.
The backend supplies the inline label, typography and visual treatment.
Declare `badge.v2` for the full contract, including all three treatments.
A badge with no explicit variant also works with the base `badge.v1` contract.
An invalid variant causes a render error. Supplying an explicit variant to a
backend that lacks `badge.v2` reports the missing capability. Core checks both
initial props and later updates before passing the presentation to the backend.
Verify all declared theme colors, distinct treatments, default restoration,
long labels, dynamic text updates and absence from the keyboard tab sequence. See
[feedback and details](../../guides/feedback-and-details.md).

## Size

[uiControlSize](../strategies/uiControlSize.md) can size badges alongside
other components. To size only badges, use the `badge` target.

```vue
<UiStrategy :use="uiControlSize(-1, { scope: { targets: ['badge'] } })">
  <UiBadge color="warning" variant="soft">Waiting</UiBadge>
</UiStrategy>
```

The size applies independently of color and variant. Without an agreed size
request, the backend uses its configured default. An explicit zero requests
the backend's ordinary size.

## Stacking

`zOrder?: UiZOrder` requests outward stacking. See [dynamic stacking](../../guides/dynamic-z-order.md) for identity, scope, lifetime, backend rendering obligations and overlap checks.
