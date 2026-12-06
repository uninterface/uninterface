# UiTreeSource

An immutable array of [UiTreeNode](UiTreeNode.md) objects, or a function receiving `{ signal: AbortSignal }` and returning that array synchronously or asynchronously. Omitting a node's children makes it a leaf. A loader that returns an empty array is still a successful branch load. Use `refresh(parentKey)` to request a new snapshot. A provider can capture its parent business key.
