# UiCollectionSummaryStatus

This describes summary-input freshness, not validation success. A supplied source owns it. Otherwise accepted retained loading/errors/staleness yield stale; an initial request yields loading; no result yields unavailable; a successful idle result yields ready.

## API

### Import

```ts
import type { UiCollectionSummaryStatus } from '@uninterface/uninterface'
```

### Declaration

```ts
export type UiCollectionSummaryStatus =
  | 'ready'
  | 'loading'
  | 'stale'
  | 'unavailable'
```

### Values

| Value | Meaning |
| --- | --- |
| `'ready'` | The summary is available. |
| `'loading'` | The summary is waiting for data. |
| `'stale'` | A retained summary needs reconciliation. |
| `'unavailable'` | The source has no summary for this scope. |

## Usage

Check the reported status reflects accepted source data and pending or failed reads. See [collection summaries](../../guides/collection-summaries.md).