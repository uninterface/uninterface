# uiValidationFailureQuery

A shared `UiStrategyQuery<'none' | 'show' | 'show-below' | 'show-embedded' | 'show-tooltip'>` identity for [uiValidationFailure](../strategies/uiValidationFailure.md).

## API

### Import

```ts
import { uiValidationFailureQuery } from '@uninterface/uninterface'
```

Backend authors can also import from `@uninterface/uninterface/backend`.

```ts
import { uiValidationFailureQuery } from '@uninterface/uninterface/backend'
```

### Declaration

```ts
import type { UiStrategyQuery } from '@uninterface/uninterface'

export declare const uiValidationFailureQuery: UiStrategyQuery<
  'none' | 'show' | 'show-below' | 'show-embedded' | 'show-tooltip',
  void
>
```

### Identity

Use `uiValidationFailureQuery.answer(value)` inside custom strategy factories. A participant queries it with its supported values using `useUiStrategy` at an existing core node, or a custom node's query method. See the [backend protocol](../backend/strategies.md#strategy-queries).

Use this identity to block incoming answers to this concern. Equal supported values agree under the [strategy agreement](../../contracts/strategy.md#queries-and-agreement) rules.

Verify typed answers, unsupported filtering, equal/conflicting contributions and custom-family blocking by this query. Exact values, meaning and supported backend subsets are documented by [uiValidationFailure](../strategies/uiValidationFailure.md).
