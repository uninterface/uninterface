# UiStrategyQuery

Typed query identity and explicit agreement. Undefined means no agreement. The query is created once and shared by authors/participants; answer enforces the value type. Custom agreements own combination semantics; common agreements require equal supported values.

## API

### Import

```ts
import type { UiStrategyQuery } from '@uninterface/uninterface'
```

### Declaration

```ts
import type { UiStrategyAnswer } from '@uninterface/uninterface'

export interface UiStrategyQuery<T, Context = void> {
  readonly kind: 'query'
  readonly key: symbol
  readonly name: string
  readonly agree: (values: readonly T[], context: Context) => T | undefined
  answer(value: T): UiStrategyAnswer
}
```

### Type parameters

| Type parameter | Meaning |
| --- | --- |
| `T` | Value carried by the strategy factory or query. |
| `Context` | Context available when evaluating the query or rendering the view. Defaults to `void`. |

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `kind` | `'query'` | Read-only. Discriminator identifying a family or query. |
| `key` | `symbol` | Read-only. Symbol used to distinguish this identity from other strategies or queries. |
| `name` | `string` | Read-only. Human-readable name used in diagnostics. |
| `agree` | `(values: readonly T[], context: Context) => T \| undefined` | Read-only. All eligible, supported contributions; no attachment priority is implied. |
| `answer` | `(value: T) =>` [`UiStrategyAnswer`](UiStrategyAnswer.md) | Create a contribution to this query with the supplied value. |

## Usage

See the strategy contract for [collecting contributions and applying agreement](../../contracts/strategy.md#queries-and-agreement).

Queries may declare a second generic context type. Participants then provide a context getter to useUiStrategy/node.query (or a render-time snapshot to node.resolve). Agreement receives that context synchronously; reactive reads remain tracked. Existing context-free queries default to void. Collection header selection uses this to evaluate selectors before agreeing on selected adaptation identity. Verify context changes, selector dependencies and unchanged scope/block semantics.
