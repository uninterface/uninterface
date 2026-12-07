# UiListLoadErrorContext

Import this type from `@uninterface/uninterface`.

`UiListLoadErrorContext<F, S>` describes one failed read. `placement` is `'initial' | 'replacement' | 'append'`, and `query` is the immutable requested [UiListQuery](UiListQuery.md), including its pagination request. Recover through the owner's `retry()` operation.
