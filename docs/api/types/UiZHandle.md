# UiZHandle

Opaque, application-owned participant identity.

## API

### Import

```ts
import type { UiZHandle } from '@uninterface/uninterface'
```

### Declaration

```ts
export interface UiZHandle {
  readonly id: symbol
  readonly domain: symbol
  readonly label: string
}
```

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `id` | `symbol` | Read-only. Runtime identity of the registered participant. |
| `domain` | `symbol` | Read-only. Registry domain that owns the handle. |
| `label` | `string` | Read-only. Human-readable diagnostic name. |

Readonly `id: symbol`, `domain: symbol`, `label: string`. Obtain a handle from `useUiZOrder`; never construct one or treat its resolved CSS value as identity. Released handles remain unavailable and are never reassigned.

## Ownership and verification

See the [stacking guide](../../guides/dynamic-z-order.md) for scope, lifetime and examples, and the [shared contract](../../contracts/dynamic-z-order.md) for implementation and verification.
