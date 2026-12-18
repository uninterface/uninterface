# UiLoadingRegion

Displays a blocking loading mask on a surface supplied by a specialized visual component.  Ordinary business compositions use a container's loading prop instead; see [loading guidance](../../guides/loading.md).

## API

### Import

```ts
import { UiLoadingRegion } from '@uninterface/uninterface'
```

### Props

| Prop | Type | Default | Meaning |
| --- | --- | --- | --- |
| `surface` | [`UiLoadingSurface`](../types/UiLoadingSurface.md) | Required | Reactive references to the owner’s overlay host, interaction target and status target. |
| `loading` | `boolean` | Required | Controls the blocking loading mask. |
| `zOrder` | [`UiZOrder`](../types/UiZOrder.md) | Omitted | Outward stacking identity. [Stacking](../../guides/dynamic-z-order.md) |

### Slots

| Slot | Slot props | Use and fallback |
| --- | --- | --- |
| `default` | None | Replaces the backend default loading presentation, usually with [`UiLoadingIndicator`](UiLoadingIndicator.md) and localized text. |

### Events

None.

### Native listeners

None. Attach listeners to the authored content surface. The loading condition controls availability.

### Strategies

| Strategy | Logical target | Effect and precedence |
| --- | --- | --- |
| [`uiControlSize`](../strategies/uiControlSize.md) | `loading-region` | Affects the default indicator where the backend uses the strategy. A native loading service can supply its own default. |
| [`uiControlSize`](../strategies/uiControlSize.md) | Authored `loading-indicator` | A [`UiLoadingIndicator`](UiLoadingIndicator.md) supplied in the default slot resolves size at its own node. |

## Usage

See [Props](#props) for required surface and pending state and [Slots](#slots) for custom mask content.

The owner initiates requests and handles errors. References may be unavailable before mount and may change reactively. Changing targets releases the old surface. Geometry attaches on client mount and rendering is backend-owned.

## Responsibility and verification

The owner establishes allocated size and clipping; the backend attaches a mask, follows local viewport/scroll offsets and retains mounted content. Interaction and busy state are restored on completion, deactivation or disposal. Focus is recovered only if the original target survives and the user has not moved elsewhere. Pointer masking alone is insufficient: keyboard interaction is blocked too. The implementation retains pre-existing inert attributes and supports overlapping loading owners. See [`UiLoadingSurface`](../types/UiLoadingSurface.md) for owner obligations.

Verify mask boundaries, pointer/keyboard blocking, scroll and resize, preserved drafts, failure release, dynamic targets, overlapping regions, localization, focus and cleanup. DOM tests do not establish clipping or native hit testing.

## Stacking

`zOrder?: UiZOrder` requests outward stacking. See [dynamic stacking](../../guides/dynamic-z-order.md) for identity, scope, lifetime, backend rendering obligations and overlap checks.

Its view registers the actual loading overlay against the explicit loading-surface host, including when teleported. The core supplies local ordering; the backend supplies geometry and appearance.
