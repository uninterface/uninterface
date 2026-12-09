# createUiToastLoadErrorHandler

Pass an existing [toast target](createUiToastTarget.md) and optional message or guarded retry through [`UiLoadErrorFeedbackOptions`](../types/UiLoadErrorFeedbackOptions.md).

## API

### Import

```ts
import { createUiToastLoadErrorHandler } from '@uninterface/uninterface'
```

### Declaration

```ts
import type {
  UiLoadErrorFeedbackOptions,
  UiLoadErrorHandler,
} from '@uninterface/uninterface'

export declare function createUiToastLoadErrorHandler<C = unknown>(
  options: UiLoadErrorFeedbackOptions<C, 'toast'>,
): UiLoadErrorHandler<C> & {
  dispose(): void
}
```

### Type parameters

| Type parameter | Meaning |
| --- | --- |
| `C` | Context published with each source failure. Defaults to `unknown`. |

### Parameters

| Parameter | Type | Meaning |
| --- | --- | --- |
| `options` | [`UiLoadErrorFeedbackOptions`](../types/UiLoadErrorFeedbackOptions.md)`<C, 'toast'>` | Existing toast target and optional message and retry handling. |

### Returns

| Return value | Meaning |
| --- | --- |
| [`UiLoadErrorHandler`](../types/UiLoadErrorHandler.md)`<C> & { dispose(): void }` | A listener accepting the error and its context. Call `dispose()` to release its route explicitly. |

Install the returned handler as a load-error listener or source subscriber. Its route follows [source failure handler ownership](../../guides/feedback-routing.md#source-failure-handlers); call `handler.dispose()` for explicit cleanup.

See [feedback routing](../../guides/feedback-routing.md#source-failure-handlers) and the [source failure example](../../guides/loading.md#handle-failed-source-attempts).
