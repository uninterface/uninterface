# UiZLayoutProps

Common stacking props for participating layouts.

## API

### Import

```ts
import type { UiZLayoutProps } from '@uninterface/uninterface'
```

### Declaration

```ts
import type { UiZOrderProps, UiZParts } from '@uninterface/uninterface'

export interface UiZLayoutProps extends UiZOrderProps {
  zParts?: UiZParts
}
```

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `zParts` | [`UiZParts`](UiZParts.md) | Optional. Local stacking declarations for supported allocation names. |

Extends `UiZOrderProps` with `zParts?: UiZParts`. Implemented by [`UiLayout`](../components/UiLayout.md), [`UiFlowLayout`](../components/UiFlowLayout.md), [`UiStartEndLayout`](../components/UiStartEndLayout.md), [`UiGridLayout`](../components/UiGridLayout.md) and [`UiRegionLayout`](../components/UiRegionLayout.md). See the component reference for its allocation names or indices.

See [`UiZOrderProps`](UiZOrderProps.md) for the shared fields.

## Ownership and verification

See the [stacking guide](../../guides/dynamic-z-order.md) for scope, lifetime and examples, and the [shared contract](../../contracts/dynamic-z-order.md) for implementation and verification.
