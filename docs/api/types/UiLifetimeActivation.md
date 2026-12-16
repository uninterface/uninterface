# UiLifetimeActivation

Describes the active period of one registration.

## API

### Import

```ts
import type { UiLifetimeActivation } from '@uninterface/uninterface'
```

### Declaration

```ts
export interface UiLifetimeActivation {
  readonly first: boolean
  readonly signal: AbortSignal
}
```

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `first` | `boolean` | Read-only. True exactly once per registration, including when the first operation fails. |
| `signal` | `AbortSignal` | Read-only. Fresh cancellation signal specific to this registration and period. |

## Usage

Use `signal.aborted` before applying a delayed result. Verify that the previous signal remains aborted after returning and that detaching and registering again starts a new first period.

[Lifetime contract](../../contracts/lifetime.md) · [Factory](../functions/createUiLifetimeControl.md)
