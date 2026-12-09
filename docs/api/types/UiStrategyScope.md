# UiStrategyScope

Limits where a strategy declaration applies. supply it as `options.scope` when calling a [strategy factory](UiStrategyFactory.md).

## API

### Import

```ts
import type { UiStrategyScope } from '@uninterface/uninterface'
```

### Declaration

```ts
import type { UiStrategyTarget } from '@uninterface/uninterface'

export interface UiStrategyScope {
  depth?: number
  targets?: readonly UiStrategyTarget[]
  stopAt?: readonly UiStrategyTarget[]
}
```

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `depth` | `number` | Optional maximum logical depth, inclusive. The attachment node is `0`. Omit for unbounded depth. Supply a nonnegative integer. |
| `targets` | `readonly` [`UiStrategyTarget`](UiStrategyTarget.md)`[]` | Optional filter for receiving roles. Omit to match all roles. An empty list matches none. |
| `stopAt` | `readonly` [`UiStrategyTarget`](UiStrategyTarget.md)`[]` | Optional roles that stop the declaration at a matching descendant and its subtree. The attachment node is excluded from this rule. |

## Usage

See the strategy contract for [logical depth, role matching, and scope limits](../../contracts/strategy.md#logical-scope-and-limits).
