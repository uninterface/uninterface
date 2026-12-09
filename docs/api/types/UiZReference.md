# UiZReference

Reference to a registered participant.

## API

### Import

```ts
import type { UiZReference } from '@uninterface/uninterface'
```

### Declaration

```ts
export type UiZReference = object | null | undefined
```

### Semantics

A registered component public instance, issued `UiZHandle`, Vue ref containing either, or null/undefined while pending. Core resolves identity through registration, never `$el` traversal. Unknown native objects do not automatically join stacking.

## Ownership and verification

See the [stacking guide](../../guides/dynamic-z-order.md) for scope, lifetime and examples, and the [shared contract](../../contracts/dynamic-z-order.md) for implementation and verification.
