# sameUiSelectionKeys

Compare two multiple-selection values by exact string-key membership.

## API

### Import

```ts
import { sameUiSelectionKeys } from '@uninterface/uninterface'
```

### Declaration

```ts
export declare function sameUiSelectionKeys(
  left: readonly string[],
  right: readonly string[],
): boolean
```

### Parameters

| Parameter | Type | Meaning |
| --- | --- | --- |
| `left` | `readonly string[]` | First selection's keys. |
| `right` | `readonly string[]` | Second selection's keys. |

### Returns

| Return value | Meaning |
| --- | --- |
| `boolean` | Whether both arrays represent the same membership. Order and duplicate occurrences do not affect the comparison. |

## Usage

Order and repeated keys have no effect. Keys remain part of the comparison when their rows are absent from the loaded source. The function reads only the supplied arrays and leaves both intact.

```ts
import { sameUiSelectionKeys } from '@uninterface/uninterface'

sameUiSelectionKeys(['omega', 'archived'], ['archived', 'omega']) // true
sameUiSelectionKeys(['omega', 'omega'], ['omega']) // true
sameUiSelectionKeys(['omega', 'archived'], ['omega']) // false
```

[`UiTree`](../components/UiTree.md) uses this comparison before publishing a multiple-selection update. Use it as the field's `inputEquals` when [dirty state](createUiFieldControl.md) should follow selection membership.
