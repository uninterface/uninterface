# uiRequiredAnnotationsQuery

A shared `UiStrategyQuery<'prefix' | 'suffix' | 'yes' | 'no'>` identity for [uiRequiredAnnotations](../strategies/uiRequiredAnnotations.md).

## API

### Import

```ts
import { uiRequiredAnnotationsQuery } from '@uninterface/uninterface'
```

Backend authors can also import from `@uninterface/uninterface/backend`.

```ts
import { uiRequiredAnnotationsQuery } from '@uninterface/uninterface/backend'
```

### Declaration

```ts
import type { UiStrategyQuery } from '@uninterface/uninterface'

export declare const uiRequiredAnnotationsQuery: UiStrategyQuery<
  'prefix' | 'suffix' | 'yes' | 'no',
  void
>
```

### Identity

Use `uiRequiredAnnotationsQuery.answer(value)` inside custom strategy factories. A participant queries it with its supported values using `useUiStrategy` at an existing core node, or a custom node's query method. See the [backend protocol](../backend/strategies.md#strategy-queries).

Use this identity to block incoming answers to this concern. Equal supported values agree under the [strategy agreement](../../contracts/strategy.md#queries-and-agreement) rules.

Verify typed answers, unsupported filtering, equal/conflicting contributions and custom-family blocking by this query. Exact values, meaning and supported backend subsets are documented by [uiRequiredAnnotations](../strategies/uiRequiredAnnotations.md).
