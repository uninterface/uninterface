# UiLifetimeDeactivation

Distinguishes the four ways that a participant can leave its active period.

## API

### Import

```ts
import type { UiLifetimeDeactivation } from '@uninterface/uninterface'
```

### Declaration

```ts
export interface UiLifetimeDeactivation {
  readonly reason: 'deactivate' | 'dispose' | 'detach' | 'parent'
}
```

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `reason` | `'deactivate' \| 'dispose' \| 'detach' \| 'parent'` | Read-only. Direct request, final disposal, requested detach cleanup or inherited inactivity. |

## Usage

Ignore the event if cleanup is identical. Verify that disposing an active parent sends `dispose` to active children. A temporary parent switch sends `parent`. Inactive children receive no duplicate deactivation.

[Lifetime contract](../../contracts/lifetime.md) · [Factory](../functions/createUiLifetimeControl.md)
