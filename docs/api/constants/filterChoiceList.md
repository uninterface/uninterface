# filterChoiceList

A stable frozen UiFilterAdaptation for pattern choice. Checkbox/radio list with explicit-policy completion actions; live choices have no Apply.

## API

### Import

```ts
import { filterChoiceList } from '@uninterface/uninterface'
```

### Declaration

```ts
import type {
  UiChoiceFilterEditorBinding,
  UiFilterAdaptation,
} from '@uninterface/uninterface'

export declare const filterChoiceList: UiFilterAdaptation<
  UiChoiceFilterEditorBinding<any>
>
```

### Identity

Select this stable choice adaptation directly or through [`uiChoiceFilterPresentation`](../strategies/uiChoiceFilterPresentation.md). The view uses shared native-backed controls.

Selection, completion and retained-session checks follow the [filter adaptation contract](../../guides/filter-adaptations.md) and [built-in filter patterns](../../guides/filter-patterns.md).