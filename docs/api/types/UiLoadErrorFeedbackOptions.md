# UiLoadErrorFeedbackOptions

Import this type from `@uninterface/uninterface`.

`UiLoadErrorFeedbackOptions<C, K>` configures the handler for source context `C` and floating destination kind `K`. Supply `target: UiFloatingFeedbackTarget<K>` and optionally `message: UiTextSource`. `retry(error, context)` can return `{ isCurrent(): boolean, run(): unknown | Promise<unknown> }` to offer recovery for that attempt. Return undefined to omit Retry. See [source failure handlers](../../guides/feedback-routing.md#source-failure-handlers).
