# createUiNotificationLoadErrorHandler

Import from `@uninterface/uninterface`. Pass an existing [notification target](createUiNotificationTarget.md) and optional message or guarded retry through [UiLoadErrorFeedbackOptions](../types/UiLoadErrorFeedbackOptions.md).

The returned `(error, context) => void` can be installed as a component listener or subscribed at the source. It uses the target's locale and queue policy. It disposes its route with the creating Vue scope. Call `handler.dispose()` to release it explicitly.

See [feedback routing](../../guides/feedback-routing.md#source-failure-handlers) and the [source failure example](../../guides/loading.md#handle-failed-source-attempts).
