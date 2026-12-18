# UiTreeSlotProps

The typed payload for [`UiTree`](../components/UiTree.md)'s default, icon and end slots. `item` is the original business record of type `T`. `context` is the readonly [`UiTreeNodeContext`](UiTreeNodeContext.md).

## API

### Import

```ts
import type { UiTreeSlotProps } from '@uninterface/uninterface'
```

### Declaration

```ts
import type { UiTreeNodeContext } from '@uninterface/uninterface'

export interface UiTreeSlotProps<T> {
  readonly item: T
  readonly context: UiTreeNodeContext
}
```

### Type parameters

| Type parameter | Meaning |
| --- | --- |
| `T` | Business item represented by the source result. |

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `item` | `T` | Read-only. Business record attached to the node. |
| `context` | [`UiTreeNodeContext`](UiTreeNodeContext.md) | Read-only. Current tree presentation and interaction state for that node. |
