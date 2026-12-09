# uiRangeFilterPresentationQuery

Typed contextual query for [uiRangeFilterPresentation](../strategies/uiRangeFilterPresentation.md), consumed at collection-filter. Answer type is UiFilterSelection<UiRangeFilterEditorBinding<any>>; context is the corresponding UiFilterViewContext.

## API

### Import

```ts
import { uiRangeFilterPresentationQuery } from '@uninterface/uninterface'
```

### Declaration

```ts
import type {
  UiFilterSelection,
  UiFilterViewContext,
  UiRangeFilterEditorBinding,
  UiStrategyQuery,
} from '@uninterface/uninterface'

export declare const uiRangeFilterPresentationQuery: UiStrategyQuery<
  UiFilterSelection<UiRangeFilterEditorBinding<any>>,
  UiFilterViewContext<UiRangeFilterEditorBinding<any>>
>
```

### Identity

This query agrees on selected range adaptation identity. See [selection and agreement](../../guides/filter-adaptations.md#select-by-context-or-explicit-strategy) for selectors, blocking, conflicts and default restoration.