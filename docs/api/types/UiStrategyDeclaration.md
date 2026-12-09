# UiStrategyDeclaration

One immutable presentation declaration produced by a family factory. Pass it to use, not block. Multiple occurrences contribute separately. Independent query answers are independently optional, not an atomic bundle.

## API

### Import

```ts
import type { UiStrategyDeclaration } from '@uninterface/uninterface'
```

### Declaration

```ts
import type {
  UiStrategyAnswer,
  UiStrategyIdentity,
  UiStrategyScope,
} from '@uninterface/uninterface'

export interface UiStrategyDeclaration {
  readonly identity: UiStrategyIdentity
  readonly scope: Readonly<UiStrategyScope>
  readonly answers: readonly UiStrategyAnswer[]
}
```

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `identity` | [`UiStrategyIdentity`](UiStrategyIdentity.md) | Read-only. Strategy family that supplied the declaration. |
| `scope` | `Readonly<`[`UiStrategyScope`](UiStrategyScope.md)`>` | Read-only. Propagation limits used to determine eligible consumers. |
| `answers` | `readonly` [`UiStrategyAnswer`](UiStrategyAnswer.md)`[]` | Read-only. Typed contributions to strategy queries. |

## Usage

See the strategy contract for [attaching declarations with `use`](../../contracts/strategy.md#attachment-and-blocking).
