# UiFeedbackHandle

Factory-returned delivery object, not a class. `readonly active: boolean` is reactive. `update(patch: Partial<UiFeedbackMessage> | (() => UiFeedbackMessage)): void` merges a patch over the current source, or replaces the source with a getter. `dismiss(): void` removes this delivery. Every method is context-free. Replacement, reset, dismissal and disposal invalidate the handle; subsequent update/dismiss calls do nothing. Core owns identity and invalidation; backends only render its current projection. Verify an old handle cannot modify or dismiss a newer delivery and an update retains slot identity.

## API

### Import

```ts
import type { UiFeedbackHandle } from '@uninterface/uninterface'
```

### Declaration

```ts
import type { UiFeedbackMessage } from '@uninterface/uninterface'

export interface UiFeedbackHandle {
  readonly active: boolean
  update(value: Partial<UiFeedbackMessage> | (() => UiFeedbackMessage)): void
  dismiss(): void
}
```

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `active` | `boolean` | Read-only. Whether the delivery still accepts changes. |
| `update` | `(value: Partial<`[`UiFeedbackMessage`](UiFeedbackMessage.md)`> \| (() =>` [`UiFeedbackMessage`](UiFeedbackMessage.md)`)) => void` | Patch the current content, or replace its source with a getter. Inactive handles are inert. |
| `dismiss` | `() => void` | Request removal of this delivery. |

## Usage

See [feedback routing](../../guides/feedback-routing.md) for ownership, complete examples and observable acceptance.
