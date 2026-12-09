# createUiCollectionSortBinding

Projects a list's sorting capability and applied query into a sort-panel binding.

## API

### Import

```ts
import { createUiCollectionSortBinding } from '@uninterface/uninterface'
```

### Declaration

```ts
import type {
  UiCollectionSortBinding,
  UiListBinding,
  UiTextSource,
} from '@uninterface/uninterface'

export declare function createUiCollectionSortBinding<T, F, S extends string>(
  list: UiListBinding<T, F, S>,
  labels: Readonly<Record<S, UiTextSource>>,
): UiCollectionSortBinding
```

### Type parameters

| Type parameter | Meaning |
| --- | --- |
| `T` | Business item type in the list. |
| `F` | Filter data shape of the list. |
| `S` | String vocabulary of the list's sort keys. |

### Parameters

| Parameter | Type | Meaning |
| --- | --- | --- |
| `list` | [`UiListBinding`](../types/UiListBinding.md)`<T, F, S>` | List binding whose query and declared sorting capabilities the result projects. |
| `labels` | `Readonly<Record<S,` [`UiTextSource`](../types/UiTextSource.md)`>>` | Nonempty text source for each sort key. A getter can read reactive translations. |

### Returns

| Return value | Meaning |
| --- | --- |
| [`UiCollectionSortBinding`](../types/UiCollectionSortBinding.md) | A reactive sort-panel binding that borrows the list's lifetime and query state. |

## Usage

Labels are resolved on presentation reads. The list owner retains lifetime and source errors. The binding needs no disposal and issues no data request of its own.

In this excerpt, `control` owns the list and `t` supplies localized labels.

```ts
const sorting = createUiCollectionSortBinding(control.bindings.list, {
  customer: () => t('customer'),
  amount: () => t('amount'),
})
```

Pass it as UiCollectionHeader's `sortBinding`, or to collectionSortPanel.view({ binding: sorting }). Field availability and single/multiple support come from the source declaration, not labels. Verify live query/label updates, guarded disabled/disposed calls and rejected unsupported keys. See [panel usage](../../guides/collection-panels.md).
