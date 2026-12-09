# UiZBand

Global ordering significance.

## API

### Import

```ts
import type { UiZBand } from '@uninterface/uninterface'
```

### Declaration

```ts
export type UiZBand = 'surface' | 'layer' | 'group' | 'local'
```

### Values

`surface | layer | group | local`, in decreasing significance. A later-band descendant cannot restart an earlier band. A later surface dominates all suffix groups/layers of an earlier one.

## Ownership and verification

See the [stacking guide](../../guides/dynamic-z-order.md) for scope, lifetime and examples, and the [shared contract](../../contracts/dynamic-z-order.md) for implementation and verification.
