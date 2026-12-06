# UiTreeNodeContext

Readonly tree presentation state keyed by stable node identity. `key`, `label` and `depth` identify the row. Root nodes have depth 1. `expandable` and `expanded` describe disclosure. `selected` means fully selected or checked. `indeterminate` means a mixed subtree in multiple selection. `selectable` and `disabled` describe availability. View gestures pass through the tree's controller and field restrictions.
