# sameUiSelectionKeys

Import from `@uninterface/uninterface`. Compare two multiple-selection values by exact string-key membership.

```ts
function sameUiSelectionKeys(
  left: readonly string[],
  right: readonly string[],
): boolean
```

Order and repeated keys have no effect. Keys remain part of the comparison when their rows are absent from the loaded source. The function reads only the supplied arrays and leaves both intact.

```ts
import { sameUiSelectionKeys } from '@uninterface/uninterface'

sameUiSelectionKeys(['omega', 'archived'], ['archived', 'omega']) // true
sameUiSelectionKeys(['omega', 'omega'], ['omega']) // true
sameUiSelectionKeys(['omega', 'archived'], ['omega']) // false
```

[UiTree](../components/UiTree.md) uses this comparison before publishing a multiple-selection update. Use it as the field's `inputEquals` when [dirty state](createUiFieldControl.md) should follow selection membership.
