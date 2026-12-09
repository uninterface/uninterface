# UiStrategyIdentity

Unique reusable family identity. Callable factories implement this interface and can be passed directly to block. The name is diagnostic; key equality determines identity.

## API

### Import

```ts
import type { UiStrategyIdentity } from '@uninterface/uninterface'
```

### Declaration

```ts
export interface UiStrategyIdentity {
  readonly kind: 'strategy'
  readonly key: symbol
  readonly name: string
}
```

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `kind` | `'strategy'` | Read-only. Discriminator identifying a family or query. |
| `key` | `symbol` | Read-only. Symbol used to distinguish this identity from other strategies or queries. |
| `name` | `string` | Read-only. Human-readable name used in diagnostics. |

## Usage

See the strategy contract for [strategy family and query identity](../../contracts/strategy.md#queries-and-agreement).
