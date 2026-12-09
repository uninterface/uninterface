# filterRangeCompact

A stable frozen UiFilterAdaptation for pattern range. Two bound projections in one input frame with integrated Apply/Clear actions.

## API

### Import

```ts
import { filterRangeCompact } from '@uninterface/uninterface'
```

### Declaration

```ts
import type {
  UiFilterAdaptation,
  UiRangeFilterEditorBinding,
} from '@uninterface/uninterface'

export declare const filterRangeCompact: UiFilterAdaptation<
  UiRangeFilterEditorBinding<any>
>
```

### Identity

Completion follows the [ordered-range rules](../../guides/filter-patterns.md#ordered-range), including explicit popup Apply and whole-editor focus exit.

Select this stable range adaptation directly or through [`uiRangeFilterPresentation`](../strategies/uiRangeFilterPresentation.md).

Selection, completion and retained-session checks follow the [filter adaptation contract](../../guides/filter-adaptations.md) and [built-in filter patterns](../../guides/filter-patterns.md).