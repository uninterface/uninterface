# UiStrategyAnswer

An erased contribution record stored by declarations. Construct with query.answer(value) for type checking; participants recover the type through shared query identity. Authors keep structured values immutable.

## API

### Import

```ts
import type { UiStrategyAnswer } from '@uninterface/uninterface'
```

### Declaration

```ts
import type { UiStrategyQuery } from '@uninterface/uninterface'

export interface UiStrategyAnswer {
  readonly query: UiStrategyQuery<any, any>
  readonly value: unknown
}
```

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `query` | [`UiStrategyQuery`](UiStrategyQuery.md)`<any, any>` | Read-only. Strategy concern addressed by the contribution. |
| `value` | `unknown` | Read-only. Value published to that query by the strategy. |

## Usage

See the strategy contract for [query contributions and agreement](../../contracts/strategy.md#queries-and-agreement).
