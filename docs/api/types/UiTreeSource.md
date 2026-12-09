# UiTreeSource

An immutable array of [`UiTreeNode`](UiTreeNode.md) objects, or a function receiving `{ signal: AbortSignal }` and returning that array synchronously or asynchronously. Omitting a node's children makes it a leaf. A loader that returns an empty array is still a successful branch load. Use `refresh(parentKey)` to request a new snapshot. A provider can capture its parent business key.

## API

### Import

```ts
import type { UiTreeSource } from '@uninterface/uninterface'
```

### Declaration

```ts
import type { UiTreeNode } from '@uninterface/uninterface'

export type UiTreeSource<T> =
  | readonly UiTreeNode<T>[]
  | ((request: {
      signal: AbortSignal
    }) => readonly UiTreeNode<T>[] | Promise<readonly UiTreeNode<T>[]>)
```

### Type parameters

| Type parameter | Meaning |
| --- | --- |
| `T` | Business item represented by the source result. |

### Variants

| Variant | Meaning |
| --- | --- |
| Array | An existing list of child nodes. |
| Provider | A function that supplies child nodes for a branch read. |
