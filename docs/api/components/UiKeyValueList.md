# UiKeyValueList

Groups read-only business properties as a semantic definition list.

## API

### Import

```ts
import { UiKeyValueList } from '@uninterface/uninterface'
```

### Props

| Prop | Type | Default | Meaning |
| --- | --- | --- | --- |
| `zOrder` | [`UiZOrder`](../types/UiZOrder.md) | Omitted | Outward stacking identity. [Stacking](../../guides/dynamic-z-order.md) |

### Slots

| Slot | Slot props | Use and fallback |
| --- | --- | --- |
| `default` | None | [`UiKeyValueItem`](UiKeyValueItem.md) declarations, directly or through components that render them. |

### Events

None.

### Native listeners

| Listener or mode | Target | Behavior |
| --- | --- | --- |
| Supported DOM observations | Definition list surface | Ordinary bubbling DOM events can be observed on the list surface. Use authored descendants for element-specific behavior. |

### Strategies

None.

## Usage

Root attributes including `aria-label` target the definition list. Put rich content inside each item’s value and keep unrelated content outside the definition list.

Backend owns label/value arrangement and responsive stacking; authors supply no widths or spacing. Nested lists belong in a value. Core provides list membership context and strategy target key-value-list. Requires key-value.v1. Verify dl/dt/dd associations, rich values, source order, attribute preservation and readable narrow layouts. See [feedback and details](../../guides/feedback-and-details.md).

## Stacking

`zOrder?: UiZOrder` requests outward stacking. See [dynamic stacking](../../guides/dynamic-z-order.md) for identity, scope, lifetime, backend rendering obligations and overlap checks.
