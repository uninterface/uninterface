# UiTreeNode

Describes a business item in a hierarchy.

## API

### Import

```ts
import type { UiTreeNode } from '@uninterface/uninterface'
```

### Declaration

```ts
import type { UiTextSource, UiTreeSource } from '@uninterface/uninterface'

export interface UiTreeNode<T> {
  readonly key: string
  readonly label: UiTextSource
  readonly item: T
  readonly children?: UiTreeSource<T>
  readonly selectable?: boolean
  readonly disabled?: boolean
}
```

### Type parameters

| Type parameter | Meaning |
| --- | --- |
| `T` | Business item represented by the source result. |

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `key` | `string` | Read-only. Nonempty, stable string identifying the node throughout the hierarchy. |
| `label` | [`UiTextSource`](UiTextSource.md) | Read-only. Item text, which can use a reactive [`UiTextSource`](UiTextSource.md). |
| `item` | `T` | Read-only. Business value of type `T`. |
| `children` | [`UiTreeSource`](UiTreeSource.md)`<T>` | Read-only. Optional [`UiTreeSource`](UiTreeSource.md) for child nodes. |
| `selectable` | `boolean` | Optional. Read-only. In single selection, leaves are selectable by default, including a lazy branch whose children resolve to an empty list. Branches opt in with `true`. In multiple selection, leaves and branches with eligible descendants are checkable by default. A node with `false` can still group or disclose descendants. |
| `disabled` | `boolean` | Optional. Read-only. Stops selection and disclosure for the node when true. |

See [`UiTree`](../components/UiTree.md) for selection and disclosure behavior.
