# UiCollectionSummarySource

`UiCollectionSummarySource<T>` is a read-only object with required scope: UiCollectionSummaryScope, coverage: 'complete' | 'partial' | 'none', status: UiCollectionSummaryStatus; optional label: string and records(): Iterator<T>. Its factory supplies a fresh consistent iterator on demand. It must not return the same consumable iterator repeatedly. Omit records for data-only assistance; calling context.records then rejects. The owner handles query snapshots, loading, stale results and cleanup. This is an optional data-access contract, not a second list control or a view-owned request service.

## API

### Import

```ts
import type { UiCollectionSummarySource } from '@uninterface/uninterface'
```

### Declaration

```ts
import type {
  UiCollectionSummaryScope,
  UiCollectionSummaryStatus,
} from '@uninterface/uninterface'

export interface UiCollectionSummarySource<T> {
  readonly scope: UiCollectionSummaryScope
  readonly coverage: 'complete' | 'partial' | 'none'
  readonly status: UiCollectionSummaryStatus
  readonly label?: string
  readonly records?: () => Iterator<T>
}
```

### Type parameters

| Type parameter | Meaning |
| --- | --- |
| `T` | Business record represented by the collection. |

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `scope` | [`UiCollectionSummaryScope`](UiCollectionSummaryScope.md) | Read-only. Identifies the records the summary represents. |
| `coverage` | `'complete' \| 'partial' \| 'none'` | Read-only. Whether those records cover all, some or none of that scope. |
| `status` | [`UiCollectionSummaryStatus`](UiCollectionSummaryStatus.md) | Read-only. Availability of the summary in the current read state. |
| `label` | `string` | Optional. Read-only. Text naming the scope represented by the summary. |
| `records` | `() => Iterator<T>` | Optional. Read-only. Iteration over the available records in the declared scope. |

## Usage

Check source-provided summary data and freshness without an implicit read. See [collection summaries](../../guides/collection-summaries.md).