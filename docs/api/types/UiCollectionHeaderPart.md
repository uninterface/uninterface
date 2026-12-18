# UiCollectionHeaderPart

Names the five public header slots. Business authors supply their content; presentation implementations compose it through UiCollectionHeaderViewContext.render. A disclosure trigger is owned and rendered by an adaptation and is not a business slot. Core omits empty direct slot output without inspecting opaque components. Check optional content, reading order and reachability in each presentation. See [`UiCollectionHeader`](../components/UiCollectionHeader.md).

## API

### Import

```ts
import type { UiCollectionHeaderPart } from '@uninterface/uninterface'
```

### Declaration

```ts
export type UiCollectionHeaderPart =
  | 'search'
  | 'filters'
  | 'sort'
  | 'actions'
  | 'info'
```

### Values

| Value | Meaning |
| --- | --- |
| `'search'` | The collection search control. |
| `'filters'` | The collection filter controls. |
| `'sort'` | The collection sort controls. |
| `'actions'` | Business actions associated with the collection. |
| `'info'` | Supplemental collection information. |
