# UiLoadErrorFeedbackOptions

`UiLoadErrorFeedbackOptions<C, K>` configures the handler for source context `C` and floating destination kind `K`. Supply `target: UiFloatingFeedbackTarget<K>` and optionally `message: UiTextSource`. `retry(error, context)` can return `{ isCurrent(): boolean, run(): unknown | Promise<unknown> }` to offer recovery for that attempt. Return undefined to omit Retry. See [source failure handlers](../../guides/feedback-routing.md#source-failure-handlers).

## API

### Import

```ts
import type { UiLoadErrorFeedbackOptions } from '@uninterface/uninterface'
```

### Declaration

```ts
import type {
  UiFloatingFeedbackTarget,
  UiTextSource,
} from '@uninterface/uninterface'

export interface UiLoadErrorFeedbackOptions<
  C,
  K extends 'toast' | 'notification',
> {
  target: UiFloatingFeedbackTarget<K>
  message?: UiTextSource
  retry?(
    error: Error,
    context: C,
  ):
    | {
        isCurrent(): boolean
        run(): unknown | Promise<unknown>
      }
    | undefined
}
```

### Type parameters

| Type parameter | Meaning |
| --- | --- |
| `C` | Source-specific context associated with a failed read. |
| `K` | Kind of floating feedback target used for load failures. Constrained to `'toast' \| 'notification'`. |

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `target` | [`UiFloatingFeedbackTarget`](UiFloatingFeedbackTarget.md)`<K>` | Target that receives feedback for failed reads. |
| `message` | [`UiTextSource`](UiTextSource.md) | Optional. Application-supplied text source for the feedback message. |
| `retry` | `((error: Error, context: C) => { isCurrent(): boolean; run(): unknown \| Promise<unknown>; } \| undefined) \| undefined` | Optional action for repeating the failed read. |
