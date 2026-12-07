# UiSearchLoadErrorContext

Import this type from `@uninterface/uninterface`.

Required second argument for search failure handlers. `{ readonly query: string }` snapshots the query from the failed request. Retry the current query through its binding's `refresh()`.
