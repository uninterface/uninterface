# UiFloatingFeedbackTarget

Factory-created toast/notification destination: readonly `kind: 'toast' | 'notification'`, readonly `state.items: readonly UiFloatingFeedbackHandle[]`, `state.queued: number`, `state.visible: number`, and context-free reset/dispose. Items include queued, visible and closing deliveries; counts distinguish active visible and waiting entries. Reset clears all deliveries; dispose immediately cleans up, settles handles and rejects future sends. Creation scope and application teardown dispose automatically. Core owns queue; backend presents automatically without an author-placed host. Verify application/modal scope, reset, explicit disposal and no process-global state.

## API

### Import

```ts
import type { UiFloatingFeedbackTarget } from '@uninterface/uninterface'
```

### Declaration

```ts
import type { UiFloatingFeedbackHandle } from '@uninterface/uninterface'

export interface UiFloatingFeedbackTarget<
  K extends 'toast' | 'notification' = 'toast' | 'notification',
> {
  readonly kind: K
  readonly state: {
    readonly items: readonly UiFloatingFeedbackHandle[]
    readonly queued: number
    readonly visible: number
  }
  reset(): void
  dispose(): void
}
```

### Type parameters

| Type parameter | Meaning |
| --- | --- |
| `K` | Kind of floating feedback, such as toast or notification. Constrained to `'toast' \| 'notification'`. Defaults to `'toast' \| 'notification'`. |

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `kind` | `K` | Read-only. Identifies the floating feedback presentation. |
| `state` | `{ readonly items: readonly` [`UiFloatingFeedbackHandle`](UiFloatingFeedbackHandle.md)`[]; readonly queued: number; readonly visible: number; }` | Read-only. Current presentation state for the target. |
| `reset` | `() => void` | Clear deliveries from this target. |
| `dispose` | `() => void` | Close the target and release its presentation resources. |

## Usage

See [toasts and notifications](../../guides/toasts-and-notifications.md) for complete examples, consumer obligations and acceptance.
