# UiLifetimeParticipant

Groups the optional callbacks contributed by a business composition.

## API

### Import

```ts
import type { UiLifetimeParticipant } from '@uninterface/uninterface'
```

### Declaration

```ts
import type { UiLifetimeActivation, UiLifetimeDeactivation } from '@uninterface/uninterface'

export interface UiLifetimeParticipant {
  activate?(event: UiLifetimeActivation): void
  deactivate?(event: UiLifetimeDeactivation): void
  dispose?(): void
}
```

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `activate` | `(event:` [`UiLifetimeActivation`](UiLifetimeActivation.md)`) => void` | Optional. Runs on entry, including immediate synchronization. |
| `deactivate` | `(event:` [`UiLifetimeDeactivation`](UiLifetimeDeactivation.md)`) => void` | Optional. Release work for one period of activity. |
| `dispose` | `() => void` | Optional. Release lifetime-wide resources at final disposal. |

## Usage

Core invokes callbacks synchronously and reports returned promise rejections without waiting for them. Verify that final deactivation precedes disposal and that an independently detached registration skips later transitions.

[Lifetime contract](../../contracts/lifetime.md) · [Factory](../functions/createUiLifetimeControl.md) · [`UiLifetimeActivation`](UiLifetimeActivation.md) · [`UiLifetimeDeactivation`](UiLifetimeDeactivation.md)
