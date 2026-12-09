# UiNoticeBinding

Producer-independent notice projection: `readonly target: 'notice'`, `readonly current: UiFeedbackMessage | undefined`, and `dismiss(): void`. The target supplies it as `target.bindings.notice`. Undefined current content makes a bound UiNotice inactive. Its close control calls dismiss and emits the view's dismiss event; programmatic binding dismissal emits no view event. Core handles visibility and action composition; backend notice.binding.v1 renders normalized text/details. View removal does not dispose the target. Verify inferred visibility, remount retention, dismissal and direct layout allocation release.

## API

### Import

```ts
import type { UiNoticeBinding } from '@uninterface/uninterface'
```

### Declaration

```ts
import type { UiFeedbackMessage } from '@uninterface/uninterface'

export interface UiNoticeBinding {
  readonly target: 'notice'
  readonly current: UiFeedbackMessage | undefined
  dismiss(): void
}
```

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `target` | `'notice'` | Read-only. Identifies the inline notice binding contract. |
| `current` | [`UiFeedbackMessage`](UiFeedbackMessage.md) `\| undefined` | Read-only. Current feedback message, or no value when the target is empty. |
| `dismiss` | `() => void` | Request dismissal of the current notice. |

## Usage

See [feedback routing](../../guides/feedback-routing.md) for ownership, complete examples and observable acceptance.

`current` retains the delivery's text sources. UiNotice resolves title, message, each detail and action label before passing content to backend views or notice slots. See [text sources](../../guides/text-sources.md).
