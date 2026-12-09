# UiCollectionSummaryContext

`UiCollectionSummaryContext<T, D = unknown>` is the summary-slot argument. Read-only members are scope: UiCollectionSummaryScope, coverage: 'complete' | 'partial' | 'none', status: UiCollectionSummaryStatus, label: string, provided: D | undefined and records(): IterableIterator<T>. Each iterator is fresh and lazy; no aggregation is selected. Default iterators capture accepted membership and selected keys, retaining original item objects. provided forwards summaryData without interpretation; business code may use it instead of iteration. Broader scopes require a source. The context is frozen; do not use it to mutate the draft.

## API

### Import

```ts
import type { UiCollectionSummaryContext } from '@uninterface/uninterface'
```

### Declaration

```ts
import type {
  UiCollectionSummaryScope,
  UiCollectionSummaryStatus,
} from '@uninterface/uninterface'

export interface UiCollectionSummaryContext<T, D = unknown> {
  readonly scope: UiCollectionSummaryScope
  readonly coverage: 'complete' | 'partial' | 'none'
  readonly status: UiCollectionSummaryStatus
  readonly label: string
  readonly provided: D | undefined
  records(): IterableIterator<T>
}
```

### Type parameters

| Type parameter | Meaning |
| --- | --- |
| `T` | Business record represented by the collection. |
| `D` | Additional summary data supplied by the owner. Defaults to `unknown`. |

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `scope` | [`UiCollectionSummaryScope`](UiCollectionSummaryScope.md) | Read-only. Identifies the records the summary represents. |
| `coverage` | `'complete' \| 'partial' \| 'none'` | Read-only. Whether those records cover all, some or none of that scope. |
| `status` | [`UiCollectionSummaryStatus`](UiCollectionSummaryStatus.md) | Read-only. Availability of the summary in the current read state. |
| `label` | `string` | Read-only. Text naming the scope represented by the summary. |
| `provided` | `D \| undefined` | Read-only. Summary data supplied by the owner, when available. |
| `records` | `() => IterableIterator<T>` | Iteration over the available records in the declared scope. |

## Usage

Verify repeatable lazy iteration over the declared summary scope. See [collection summaries](../../guides/collection-summaries.md).