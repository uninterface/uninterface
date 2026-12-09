# UiStrategyFactory

A callable strategy family.

## API

### Import

```ts
import type { UiStrategyFactory } from '@uninterface/uninterface'
```

### Declaration

```ts
import type {
  UiStrategyDeclaration,
  UiStrategyIdentity,
  UiStrategyScope,
} from '@uninterface/uninterface'

export interface UiStrategyFactory<T> extends UiStrategyIdentity {
  (
    value: T,
    options?: {
      scope?: UiStrategyScope
    },
  ): UiStrategyDeclaration
}
```

### Type parameters

| Type parameter | Meaning |
| --- | --- |
| `T` | Value type accepted by this family. The factory's `answers` callback translates it into contributions. |

### Parameters

| Parameter | Type | Meaning |
| --- | --- | --- |
| `value` | `T` | Required. Policy input for this strategy family. Its accepted values and interpretation belong to the family. |
| `options` | `{ scope?:` [`UiStrategyScope`](UiStrategyScope.md) `}` | Optional. Set `options.scope` to restrict the [targets, depth and boundaries](UiStrategyScope.md). |

### Returns

| Return value | Meaning |
| --- | --- |
| [`UiStrategyDeclaration`](UiStrategyDeclaration.md) | Immutable declaration to pass to [`UiStrategy.use`](../components/UiStrategy.md#props). |

The factory also exposes the [family identity fields](UiStrategyIdentity.md).

Pass the factory itself to [`UiStrategy.block`](../components/UiStrategy.md#props) to block
incoming declarations from the entire family.

## Usage

See the strategy contract for [attaching declarations and blocking a family](../../contracts/strategy.md#attachment-and-blocking).
