# UiTreeCollection

A readonly, observable snapshot of a root or direct-child collection. `nodes` holds the last accepted list of [`UiTreeNode`](UiTreeNode.md) objects. `loaded` indicates whether the collection has accepted data, including a successful empty result. `status` is `idle`, `loading`, `ready`, `refreshing`, or `error`. `error` is the latest failure as an `Error`, or `null` when there is no failure. Pending refresh and failure retain previously loaded children.

## API

### Import

```ts
import type { UiTreeCollection } from '@uninterface/uninterface'
```

### Declaration

```ts
import type { UiTreeNode } from '@uninterface/uninterface'

export interface UiTreeCollection<T> {
  readonly nodes: readonly UiTreeNode<T>[]
  readonly loaded: boolean
  readonly status: 'idle' | 'loading' | 'ready' | 'refreshing' | 'error'
  readonly error: Error | null
}
```

### Type parameters

| Type parameter | Meaning |
| --- | --- |
| `T` | Business item represented by the source result. |

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `nodes` | `readonly` [`UiTreeNode`](UiTreeNode.md)`<T>[]` | Read-only. Accepted nodes in the requested branch. |
| `loaded` | `boolean` | Read-only. Whether the branch has accepted a result, including an empty one. |
| `status` | `'idle' \| 'loading' \| 'ready' \| 'refreshing' \| 'error'` | Read-only. Read phase for the branch. |
| `error` | `Error \| null` | Read-only. Current branch read failure, when present. |
