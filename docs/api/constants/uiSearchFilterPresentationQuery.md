# uiSearchFilterPresentationQuery

Typed contextual query for [uiSearchFilterPresentation](../strategies/uiSearchFilterPresentation.md), consumed at collection-filter. Answer type is UiFilterSelection<UiSearchFilterEditorBinding>; context is the corresponding UiFilterViewContext.

## API

### Import

```ts
import { uiSearchFilterPresentationQuery } from '@uninterface/uninterface'
```

### Declaration

```ts
import type {
  UiFilterSelection,
  UiFilterViewContext,
  UiSearchFilterEditorBinding,
  UiStrategyQuery,
} from '@uninterface/uninterface'

export declare const uiSearchFilterPresentationQuery: UiStrategyQuery<
  UiFilterSelection<UiSearchFilterEditorBinding>,
  UiFilterViewContext<UiSearchFilterEditorBinding>
>
```

### Identity

This query agrees on selected search adaptation identity. See [selection and agreement](../../guides/filter-adaptations.md#select-by-context-or-explicit-strategy) for selectors, blocking, conflicts and default restoration.