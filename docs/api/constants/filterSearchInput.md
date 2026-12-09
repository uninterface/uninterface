# filterSearchInput

A stable frozen UiFilterAdaptation for pattern search. Search input frame with context-aware labels, explicit search action.

## API

### Import

```ts
import { filterSearchInput } from '@uninterface/uninterface'
```

### Declaration

```ts
import type {
  UiFilterAdaptation,
  UiSearchFilterEditorBinding,
} from '@uninterface/uninterface'

export declare const filterSearchInput: UiFilterAdaptation<UiSearchFilterEditorBinding>
```

### Identity

Its view function implements the actual Vue composition; native controls and themes come from the selected backend. Use directly or return it from uiSearchFilterPresentation. Object identity is authoritative; its diagnostic name is not a registry key. Shared surfaces retain validation/field context and completion operations without interpreting a layout description.

Selection, completion and retained-session checks follow the [filter adaptation contract](../../guides/filter-adaptations.md) and [built-in filter patterns](../../guides/filter-patterns.md).