# createUiStrategy

Defines one reusable custom strategy family. Create/export it once, then call the returned factory to declare scoped presentation preferences.

## API

### Import

```ts
import { createUiStrategy } from '@uninterface/uninterface'
```

### Declaration

```ts
import type {
  UiStrategyAnswer,
  UiStrategyFactory,
} from '@uninterface/uninterface'

export declare function createUiStrategy<T>(definition: {
  name: string
  answers: (value: T) => readonly UiStrategyAnswer[]
}): UiStrategyFactory<T>
```

### Type parameters

| Type parameter | Meaning |
| --- | --- |
| `T` | Input understood by this family of presentation declarations. |

### Parameters

| Parameter | Type | Meaning |
| --- | --- | --- |
| `definition` | `{ name: string; answers: (value: T) => readonly` [`UiStrategyAnswer`](../types/UiStrategyAnswer.md)`[]; }` | Diagnostic name and synchronous callback that maps an argument to typed query answers. |

### Returns

| Return value | Meaning |
| --- | --- |
| [`UiStrategyFactory`](../types/UiStrategyFactory.md)`<T>` | A reusable strategy factory. Calling it creates an immutable declaration with optional scope. |

The name is diagnostic; the returned callable's unique symbol key is identity. `answers` runs synchronously at declaration creation, validates custom arguments and returns typed `query.answer(value)` records. Unexpected errors propagate. Each call accepts `(value, { scope? }?)`, copies/freezes the scope arrays and answer list, and returns an immutable declaration. A declaration's answer values are not deep-cloned: authors must keep structured answer values immutable. Negative/fractional/nonfinite depth throws.

Common and custom factories share the same mechanism. Backends understand query contracts rather than custom family names. Independent answers are not an atomic presentation bundle. See [custom strategy examples](../../guides/strategies.md#common-and-custom-declarations) and the [strategy contract](../../contracts/strategy.md).

Implementation responsibility: preserve unique identity and immutable declaration structure; never transfer business state ownership to the strategy. Verify argument checking, distinct same-name families, scope capture, blocking by family and use of common/custom queries.
