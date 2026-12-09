# UiZOrderProps

Common component stacking props.

## API

### Import

```ts
import type { UiZOrderProps } from '@uninterface/uninterface'
```

### Declaration

```ts
import type { UiZOrder } from '@uninterface/uninterface'

export interface UiZOrderProps {
  zOrder?: UiZOrder
}
```

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `zOrder` | [`UiZOrder`](UiZOrder.md) | Optional. Outward stacking declaration for the rendered participant. |

`interface UiZOrderProps { zOrder?: UiZOrder }`. Every public component consumes this prop, including renderless/declaration/composite components. Never forward it as a DOM attribute.

## Ownership and verification

See the [stacking guide](../../guides/dynamic-z-order.md) for scope, lifetime and examples, and the [shared contract](../../contracts/dynamic-z-order.md) for implementation and verification.
