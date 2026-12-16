# UiLifetimeBinding

Gives consumers reactive activity observations and a participation hook.

## API

### Import

```ts
import type { UiLifetimeBinding } from '@uninterface/uninterface'
```

### Declaration

```ts
import type { UiLifetimeParticipant } from '@uninterface/uninterface'

export interface UiLifetimeBinding {
  readonly active: boolean
  readonly disposed: boolean
  readonly signal: AbortSignal
  attach(
    participant: UiLifetimeParticipant,
  ): (options?: { deactivate?: boolean }) => void
}
```

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `active` | `boolean` | Read-only. Effective activity, including ancestor restrictions. |
| `disposed` | `boolean` | Read-only. Terminal state, visible before final deactivation. |
| `signal` | `AbortSignal` | Read-only. Aborts only on disposal. |
| `attach` | `(participant:` [`UiLifetimeParticipant`](UiLifetimeParticipant.md)`) => (options?: { deactivate?: boolean }) => void` | Register once per participant object. Throws after disposal. |

## Usage

Pass the original `owner.bindings.lifetime` to controls and child owners. Copying its properties loses the association. Active owners invoke activation before returning the detach function. Calling it removes the registration silently. Pass `{ deactivate: true }` to end the current active period too. Verify that other participants keep running after removal.

[Lifetime contract](../../contracts/lifetime.md) · [Factory](../functions/createUiLifetimeControl.md) · [`UiLifetimeParticipant`](UiLifetimeParticipant.md)
