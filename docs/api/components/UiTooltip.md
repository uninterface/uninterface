# UiTooltip

Supplemental host description. Use in an application initialized by createUiApplication.

## API

### Import

```ts
import { UiTooltip } from '@uninterface/uninterface'
```

### Props

| Prop | Type | Default | Meaning |
| --- | --- | --- | --- |
| `text` | `string` | Omitted | Plain label content. Authored default content takes precedence. |
| `visible` | `boolean` | Local visibility | Controlled visibility through [v-model:visible](#events). Omission gives the mounted view local visibility. |
| `disabled` | `boolean` | `false` | Prevents tooltip activation. |
| `trigger` | [`UiTooltipTrigger`](../types/UiTooltipTrigger.md) `\| readonly` [`UiTooltipTrigger`](../types/UiTooltipTrigger.md)`[]` | `['hover', 'focus']` | Interactions that request visibility. |
| `placement` | [`UiTooltipPlacement`](../types/UiTooltipPlacement.md) | `'top'` | Preferred side of the host. |
| `zOrder` | [`UiZOrder`](../types/UiZOrder.md) | Omitted | Outward stacking identity. [Stacking](../../guides/dynamic-z-order.md) |

### Slots

| Slot | Slot props | Use and fallback |
| --- | --- | --- |
| `host` | `{ trigger: { 'data-uninterface-tooltip-host': string; onPointerenter(): void; onPointerleave(): void; onFocusin(): void; onFocusout(): void; onClickCapture(): void; }; }` | Required trigger content. Forward the binding to exactly one actual target. |
| `default` | None | Formatted noninteractive message. Uses the text prop when omitted. |

### Events

| Event | Arguments | When it fires |
| --- | --- | --- |
| `update:visible` | `(visible: boolean)` | Requests visibility on an eligible trigger. Local mode writes before notifying. Controlled visibility follows the supplied value. |

### Native listeners

None. Attach native observations to the authored target and combine them with the trigger binding. Use the visibility event for the logical tooltip.

### Strategies

None.

## Usage

`text?: string` supplies plain content; the default slot overrides it with noninteractive formatted content. Required host slot receives `{ trigger }`; forward it to exactly one real target. Optional `visible?: boolean` with `update:visible` supports v-model:visible. Otherwise visibility is local. `disabled?: boolean` defaults false. `trigger` accepts hover, focus, click or an array; default is hover and focus. `placement` is top (default), bottom, left or right.

```vue
<UiTooltip text="Additional information"><template #host="{ trigger }"><UiButton v-bind="trigger">Help</UiButton></template></UiTooltip>
```

## Ownership and implementation

Core owns visibility requests. Backends position native tooltip surfaces and connect descriptions without replacing existing aria-describedby associations. Hover can continue over content; Escape and outside click dismiss. Disabled suppresses the tooltip independently of host availability. Do not place actions inside tooltip content. The anchor needs at least half of its area visible after clipping and overlap by known layout regions. This check applies while the tooltip is requested.

See the [supplemental host description guide](../../guides/navigation-and-tooltips.md) for setup and composition.

## Observable verification

Verify focus and hover open it, Escape closes it, disabled suppresses it, and host activation continues normally. Real-browser placement and hover geometry require separate acceptance.

## Stacking

`zOrder?: UiZOrder` requests outward stacking. See [dynamic stacking](../../guides/dynamic-z-order.md) for identity, scope, lifetime, backend rendering obligations and overlap checks.

The outward declaration concerns the host/trigger composition. A tooltip owned directly by a modal paints above the body and below the modal header and footer. A tooltip anchored in either section opens toward the body. A tooltip inside a popup inherits that popup’s ordering and respects the modal’s available area. Outside a modal, the tooltip uses its enclosing popup’s scope or the owning Surface’s Floating layer.
