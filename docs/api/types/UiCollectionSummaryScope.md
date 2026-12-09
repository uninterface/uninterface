# UiCollectionSummaryScope

Loaded is the default accepted window; page is a replacement window; selected includes accepted selected records and can have partial coverage. Accumulation rejects page. Matching/all/custom require an owner source; no scope implicitly fetches data.

## API

### Import

```ts
import type { UiCollectionSummaryScope } from '@uninterface/uninterface'
```

### Declaration

```ts
export type UiCollectionSummaryScope =
  | 'loaded'
  | 'page'
  | 'selected'
  | 'matching'
  | 'all'
  | 'custom'
```

### Values

| Value | Meaning |
| --- | --- |
| `'loaded'` | Records currently retained by the collection. |
| `'page'` | Records in the current page. |
| `'selected'` | Records represented by the current selection. |
| `'matching'` | Records matching the query. |
| `'all'` | The entire source collection. |
| `'custom'` | A scope defined by the business composition. |

## Usage

Verify loaded, matching and other supported scopes use their declared coverage. See [collection summaries](../../guides/collection-summaries.md).