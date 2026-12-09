# UiStrategyBlock

An incoming propagation barrier selector. Family identity removes matching declarations; query identity blocks all incoming answers to that concern while preserving other answers. Local/descendant declarations remain eligible. No declaration order precedence is introduced.

## API

### Import

```ts
import type { UiStrategyBlock } from '@uninterface/uninterface'
```

### Declaration

```ts
import type {
  UiStrategyIdentity,
  UiStrategyQuery,
} from '@uninterface/uninterface'

export type UiStrategyBlock = UiStrategyIdentity | UiStrategyQuery<any, any>
```

### Variants

Use the family identity to block that family. Use a [query identity](UiStrategyQuery.md) to block incoming contributions to the whole concern. See [`UiStrategyIdentity`](UiStrategyIdentity.md) for the object fields.

## Usage

See the strategy contract for [family and query barriers](../../contracts/strategy.md#attachment-and-blocking).

See [`UiStrategyIdentity`](UiStrategyIdentity.md), [`UiStrategyQuery`](UiStrategyQuery.md) for the fields of the object variants.
