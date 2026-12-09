# UiZPartSelector

A layout-local allocation selector.

## API

### Import

```ts
import type { UiZPartSelector } from '@uninterface/uninterface'
```

### Declaration

```ts
import type { UiZReference } from '@uninterface/uninterface'

export type UiZPartSelector = string | number | UiZReference
```

### Semantics

A string name/canonical index, zero-based numeric index, registered component reference, explicit handle, or pending null/undefined. A known live reference outside this layout fails. Instance selectors follow keyed moves; indices follow source positions.

## Ownership and verification

See the [stacking guide](../../guides/dynamic-z-order.md) for scope, lifetime and examples, and the [shared contract](../../contracts/dynamic-z-order.md) for implementation and verification.
