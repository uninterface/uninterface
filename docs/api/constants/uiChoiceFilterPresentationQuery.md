# uiChoiceFilterPresentationQuery

Typed contextual query for [uiChoiceFilterPresentation](../strategies/uiChoiceFilterPresentation.md), consumed at collection-filter. Answer type is UiFilterSelection<UiChoiceFilterEditorBinding<any>>; context is the corresponding UiFilterViewContext.

## API

### Import

```ts
import { uiChoiceFilterPresentationQuery } from '@uninterface/uninterface'
```

### Declaration

```ts
import type {
  UiChoiceFilterEditorBinding,
  UiFilterSelection,
  UiFilterViewContext,
  UiStrategyQuery,
} from '@uninterface/uninterface'

export declare const uiChoiceFilterPresentationQuery: UiStrategyQuery<
  UiFilterSelection<UiChoiceFilterEditorBinding<any>>,
  UiFilterViewContext<UiChoiceFilterEditorBinding<any>>
>
```

### Identity

This query agrees on selected choice adaptation identity. See [selection and agreement](../../guides/filter-adaptations.md#select-by-context-or-explicit-strategy) for selectors, blocking, conflicts and default restoration.