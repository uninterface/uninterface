# createUiStrategyQuery

Defines a typed presentation concern and its explicit synchronous agreement. Create/export the query once for all authors and participants to share.

## API

### Import

```ts
import { createUiStrategyQuery } from '@uninterface/uninterface'
```

### Declaration

```ts
import type { UiStrategyQuery } from '@uninterface/uninterface'

export declare function createUiStrategyQuery<T, Context = void>(definition: {
  name: string
  agree: (values: readonly T[], context: Context) => T | undefined
}): UiStrategyQuery<T, Context>
```

### Type parameters

| Type parameter | Meaning |
| --- | --- |
| `T` | Type of values contributed to this query and returned by agreement. |
| `Context` | Participant-supplied context type. Defaults to `void`. |

### Parameters

| Parameter | Type | Meaning |
| --- | --- | --- |
| `definition` | `{ name: string; agree: (values: readonly T[], context: Context) => T \| undefined; }` | Diagnostic name and synchronous agreement callback. Return `undefined` when applicable answers do not agree. |

### Returns

| Return value | Meaning |
| --- | --- |
| [`UiStrategyQuery`](../types/UiStrategyQuery.md)`<T, Context>` | A typed query identity whose `answer` method creates contributions for that query. |

The unique symbol key is identity; equal names do not merge independently created queries. `answer(value)` creates a typed contribution. Undefined is reserved for no agreement; use another representation for an answer meaning absence. Core calls agree only with a nonempty frozen array of applicable, supported values. Agreement receives all contributions, with no automatic priority; design order-independent agreement unless the query explicitly establishes order semantics. Undefined retains the backend default and reports no-agreement. Unexpected errors or an unsupported returned value are errors.

Backend participants declare supported values and implement the result. Optional unanswered/unsupported concerns retain normal presentation. Query blocking removes every incoming contribution to this concern. See the [strategy contract](../../contracts/strategy.md#queries-and-agreement) and [backend query API](../backend/strategies.md#strategy-queries).

## Observable verification

Check typed answers reject incompatible values, same-name identities stay distinct, custom agreement combines contributions correctly, unsupported inputs are filtered and errors propagate.

For context-dependent agreement, verify reactive context and selector changes under [`UiStrategyQuery`](../types/UiStrategyQuery.md#usage).