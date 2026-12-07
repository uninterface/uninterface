# UiBranchLoadErrorContext

Import this type from `@uninterface/uninterface`.

Required second argument for Tree and entry-source failure handlers. `{ readonly parentKey?: string }` identifies the failed parent. A root failure passes an empty object. Retry a tree or entry branch through its owner's `refresh(context.parentKey)`.
