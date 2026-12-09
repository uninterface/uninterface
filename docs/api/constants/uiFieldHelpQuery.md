# uiFieldHelpQuery

A shared `UiStrategyQuery<'together' | 'replace-help'>` identity for [uiFieldHelp](../strategies/uiFieldHelp.md).

## API

### Import

```ts
import { uiFieldHelpQuery } from '@uninterface/uninterface'
```

Backend authors can also import from `@uninterface/uninterface/backend`.

```ts
import { uiFieldHelpQuery } from '@uninterface/uninterface/backend'
```

### Declaration

```ts
import type { UiStrategyQuery } from '@uninterface/uninterface'

export declare const uiFieldHelpQuery: UiStrategyQuery<
  'replace-help' | 'together',
  void
>
```

### Identity

Use `uiFieldHelpQuery.answer(value)` inside custom strategy factories. A participant queries it with its supported values using `useUiStrategy` at an existing core node, or a custom node's query method. See the [backend protocol](../backend/strategies.md#strategy-queries).

Use this identity to block incoming answers to this concern. Equal supported values agree under the [strategy agreement](../../contracts/strategy.md#queries-and-agreement) rules.

Verify typed answers, unsupported filtering, equal/conflicting contributions and custom-family blocking by this query. Exact values, meaning and supported backend subsets are documented by [uiFieldHelp](../strategies/uiFieldHelp.md).
