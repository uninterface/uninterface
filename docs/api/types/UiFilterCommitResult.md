# UiFilterCommitResult

`UiFilterCommitResult = 'committed' | 'unchanged' | 'invalid' | 'unavailable' | 'superseded'`.

## API

### Import

```ts
import type { UiFilterCommitResult } from '@uninterface/uninterface'
```

### Declaration

```ts
export type UiFilterCommitResult =
  | 'committed'
  | 'unchanged'
  | 'invalid'
  | 'unavailable'
  | 'superseded'
```

### Values

| Value | Meaning |
| --- | --- |
| `'committed'` | The new criterion was applied. |
| `'unchanged'` | The criterion already matches the accepted value. |
| `'invalid'` | Validation failed and the committed value remains in effect. |
| `'unavailable'` | The interaction cannot currently commit. |
| `'superseded'` | Newer work retired this commit. |

## Usage

Committed means criteria accepted by the query owner, not remote-read completion. Unchanged means the current criterion already matches and no query is issued; draft normalization/reset may still occur. Invalid leaves editable draft/feedback without a write. Unavailable means disabled/disposed/unsupported or source rejection. Superseded means a newer edit, external replacement or lifecycle transition invalidated asynchronous work.

UiCollectionFilter's view-context submit/clear emits applied only for committed/unchanged results. Unexpected explicit exceptions reject and populate binding.error. Verify results with delayed validation and remote reads independently.

See [reusable collection filters](../../guides/collection-filters.md) for ownership, examples and acceptance.
