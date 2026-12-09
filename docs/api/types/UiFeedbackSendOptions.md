# UiFeedbackSendOptions

Optional second argument of a floating route's send: `duration?: number | null` overrides target default; `content?: (context: UiFeedbackContentContext) => VNodeChild` supplies that delivery's Vue slot. No content means default message/details. Custom content replaces the body but retains title, summary announcement and declared standard actions. Content must be a function, not an HTML string or cached global VNode. Inline notice routes do not accept these options. Core validates lifetime and mounts stable keyed deliveries; backend owns presentation. Verify default/custom mixing, deferred mounting, metadata updates and per-item persistence.

## API

### Import

```ts
import type { UiFeedbackSendOptions } from '@uninterface/uninterface'
```

### Declaration

```ts
import type { UiFeedbackContentContext } from '@uninterface/uninterface'
import type { VNodeChild } from 'vue'

export interface UiFeedbackSendOptions {
  duration?: number | null
  content?: (context: UiFeedbackContentContext) => VNodeChild
}
```

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `duration` | `number \| null` | Optional. Override the target duration for this delivery. `null` keeps it until dismissal. |
| `content` | `(context:` [`UiFeedbackContentContext`](UiFeedbackContentContext.md)`) => VNodeChild` | Optional. A per-delivery Vue slot. Called only while the item is presented. |

## Usage

See [toasts and notifications](../../guides/toasts-and-notifications.md) for complete examples, consumer obligations and acceptance.
