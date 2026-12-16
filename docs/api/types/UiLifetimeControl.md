# UiLifetimeControl

Coordinates the confirmed activity of one business scope.

## API

### Import

```ts
import type { UiLifetimeControl } from '@uninterface/uninterface'
```

### Declaration

```ts
import type { UiLifetimeBinding } from '@uninterface/uninterface'

export interface UiLifetimeControl {
  readonly state: {
    readonly requestedActive: boolean
    readonly active: boolean
    readonly disposed: boolean
  }
  readonly bindings: { readonly lifetime: UiLifetimeBinding }
  activate(): void
  deactivate(): void
  dispose(): void
}
```

### Fields

Both `state` and `bindings` are read-only. Use the owner methods to request transitions.

| Field | Type | Meaning |
| --- | --- | --- |
| `state.requestedActive` | `boolean` | Read-only. Owner preference, retained while an ancestor is inactive. |
| `state.active` | `boolean` | Read-only. Effective activity after applying ancestor state. |
| `state.disposed` | `boolean` | Read-only. True permanently once disposal commits. |
| `bindings.lifetime` | [`UiLifetimeBinding`](UiLifetimeBinding.md) | Read-only. Stable role for controls and business participants. |
| `activate` | `() => void` | Request activation. An inactive parent suppresses it. |
| `deactivate` | `() => void` | Withdraw the request while retaining the lifetime. |
| `dispose` | `() => void` | End this subtree, including inactive descendants. |

## Usage

Check that repeated requests do nothing and a disposed owner rejects further activation and deactivation. Keep the owner with the composition that approves transitions. Give borrowers its binding.

[Lifetime contract](../../contracts/lifetime.md) · [Factory](../functions/createUiLifetimeControl.md)
