# UiLoadErrorHandler

Import this type from `@uninterface/uninterface`.

`UiLoadErrorHandler<C> = (error: Error, context: C) => void`. Sources publish current failures after recording their state and releasing the request lock. Error instances and subclasses pass through. Thrown values are wrapped in an Error with the original value as `cause`. See [source failure handling](../../guides/loading.md#handle-failed-source-attempts).
