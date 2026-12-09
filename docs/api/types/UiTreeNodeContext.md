# UiTreeNodeContext

Readonly tree presentation state keyed by stable node identity. `key`, `label` and `depth` identify the row. Root nodes have depth 1. `expandable` and `expanded` describe disclosure. `selected` means fully selected or checked. `indeterminate` means a mixed subtree in multiple selection. `selectable` and `disabled` describe availability. View gestures pass through the tree's controller and field restrictions.

## API

### Import

```ts
import type { UiTreeNodeContext } from '@uninterface/uninterface'
```

### Declaration

```ts
export interface UiTreeNodeContext {
  readonly key: string
  readonly label: string
  readonly depth: number
  readonly expandable: boolean
  readonly expanded: boolean
  readonly selected: boolean
  readonly indeterminate: boolean
  readonly selectable: boolean
  readonly disabled: boolean
}
```

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `key` | `string` | Read-only. Stable key of this node. |
| `label` | `string` | Read-only. Resolved label for this node. |
| `depth` | `number` | Read-only. Nesting depth in the rendered tree. |
| `expandable` | `boolean` | Read-only. Whether the node can expose children. |
| `expanded` | `boolean` | Read-only. Whether the node's children are expanded. |
| `selected` | `boolean` | Read-only. Selection state for this node. |
| `indeterminate` | `boolean` | Read-only. Partial selection state for this node. |
| `selectable` | `boolean` | Read-only. Whether this node can participate in selection. |
| `disabled` | `boolean` | Read-only. Whether the node's interactions are restricted. |
