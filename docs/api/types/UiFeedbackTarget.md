# UiFeedbackTarget

Factory-created object with `readonly bindings: { readonly notice: UiNoticeBinding }`, `reset(): void` and `dispose(): void`. A virtual target retains one current delivery across borrowing view mounts. New sends replace its previous delivery. Reset clears the current item from any route. Disposal clears it and rejects subsequent sends; disposal/reset are context-free and idempotent. Core owns state and isolation; the backend renders through UiNotice. Verify two connected routes cannot clear each other's items through route reset, while target reset clears either.

## API

### Import

```ts
import type { UiFeedbackTarget } from '@uninterface/uninterface'
```

### Declaration

```ts
import type { UiNoticeBinding } from '@uninterface/uninterface'

export interface UiFeedbackTarget {
  readonly bindings: {
    readonly notice: UiNoticeBinding
  }
  reset(): void
  dispose(): void
}
```

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `bindings` | `{ readonly notice:` [`UiNoticeBinding`](UiNoticeBinding.md)`; }` | Read-only. Notice binding for the current inline delivery. |
| `reset` | `() => void` | Clear the target's current feedback. |
| `dispose` | `() => void` | Retire the target and release its resources. |

## Usage

See [feedback routing](../../guides/feedback-routing.md) for ownership, complete examples and observable acceptance.
