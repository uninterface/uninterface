# UiCollectionHeaderContext

Read-only snapshot passed to header selectors and presentation render functions: Environment is the configured responsive token, not a measured width. Parts lists nonempty direct public slot output; opaque components are not inspected. Active counts are separately validated business-supplied counts, not inferred criteria. Filter activity excludes search unless the business explicitly defines otherwise; sort activity counts levels. Do not mutate this snapshot. Core evaluates business slots once per render and tracks reactive selection/render reads. Verify environment, slot visibility and count changes without requests or duplicate slot evaluation. See [uiCollectionHeaderPresentation](../strategies/uiCollectionHeaderPresentation.md).

## API

### Import

```ts
import type { UiCollectionHeaderContext } from '@uninterface/uninterface'
```

### Declaration

```ts
import type {
  UiCollectionHeaderPart,
  UiResponsiveContext,
} from '@uninterface/uninterface'

export interface UiCollectionHeaderContext {
  readonly environment: UiResponsiveContext
  readonly parts: readonly UiCollectionHeaderPart[]
  readonly activeFilterCount: number
  readonly activeSortCount: number
}
```

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `environment` | [`UiResponsiveContext`](UiResponsiveContext.md) | Read-only. Responsive context used to evaluate the presentation. |
| `parts` | `readonly` [`UiCollectionHeaderPart`](UiCollectionHeaderPart.md)`[]` | Read-only. Header parts supplied by this composition. |
| `activeFilterCount` | `number` | Read-only. Count of active committed filters. |
| `activeSortCount` | `number` | Read-only. Count of applied sort clauses. |
