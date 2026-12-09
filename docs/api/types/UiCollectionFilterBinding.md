# UiCollectionFilterBinding

`UiCollectionFilterBinding` is the non-generic presenter-facing binding returned by createUiCollectionFilter.

## API

### Import

```ts
import type { UiCollectionFilterBinding } from '@uninterface/uninterface'
```

### Declaration

```ts
import type {
  UiFilterCommitResult,
  UiFilterEditingPolicy,
  UiFilterSummary,
} from '@uninterface/uninterface'

export interface UiCollectionFilterBinding {
  readonly target: 'collection-filter'
  readonly key: string
  readonly label: string
  readonly fieldKeys: readonly string[]
  readonly active: boolean
  readonly available: boolean
  readonly disabled: boolean
  readonly dirty: boolean
  readonly validating: boolean
  readonly error: unknown
  readonly summary: UiFilterSummary
  readonly canClear: boolean
  readonly canRemoveSummaryItem: boolean
  readonly editing: UiFilterEditingPolicy
  commit(): Promise<UiFilterCommitResult>
  clear(): UiFilterCommitResult
  removeSummaryItem(key: string): UiFilterCommitResult
  discard(): void
}
```

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `target` | `'collection-filter'` | Read-only. Identifies the reusable collection-filter contract. |
| `key` | `string` | Read-only. Stable identity of the filter in its collection. |
| `label` | `string` | Read-only. Resolved, current label for the filter. |
| `fieldKeys` | `readonly string[]` | Read-only. Query keys represented by the filter, used to associate it with fields or columns. |
| `active` | `boolean` | Read-only. Whether the committed criterion currently contributes a filter. |
| `available` | `boolean` | Read-only. Whether the host should offer the filter. |
| `disabled` | `boolean` | Read-only. Whether interaction is blocked. |
| `dirty` | `boolean` | Read-only. Whether the editor draft differs from the committed criterion. |
| `validating` | `boolean` | Read-only. Whether the current draft is undergoing validation. |
| `error` | `unknown` | Read-only. Failure from the current filter operation. |
| `summary` | [`UiFilterSummary`](UiFilterSummary.md) | Read-only. Display summary of the committed criterion. |
| `canClear` | `boolean` | Read-only. Whether the current criterion can be cleared. |
| `canRemoveSummaryItem` | `boolean` | Read-only. Whether the filter supports removing individual summary items. |
| `editing` | [`UiFilterEditingPolicy`](UiFilterEditingPolicy.md) | Read-only. Commit policy established at control creation. |
| `commit` | `() => Promise<`[`UiFilterCommitResult`](UiFilterCommitResult.md)`>` | Validate and apply the current draft to the collection query. |
| `clear` | `() =>` [`UiFilterCommitResult`](UiFilterCommitResult.md) | Clear the committed criterion using the definition's clear policy. |
| `removeSummaryItem` | `(key: string) =>` [`UiFilterCommitResult`](UiFilterCommitResult.md) | Remove one criterion contribution by its summary key. |
| `discard` | `() => void` | Replace the draft with the committed value. |

## Usage

Readonly reactive observations: target='collection-filter', key, label, fieldKeys, active, available, disabled, dirty, validating, error, summary, canClear, canRemoveSummaryItem and editing. Only factory-created bindings may be rendered. Active/summary describe current query criteria, not draft or retained result metadata. error is an unexpected editor/commit exception, not ordinary validation feedback or a list-source error.

Operations: commit(): Promise<UiFilterCommitResult>; clear(): UiFilterCommitResult; removeSummaryItem(key): UiFilterCommitResult; discard(): void. Clear/removal operate on latest criteria and cancel obsolete work. Clearing is available when supported/enabled and active or dirty. Removal validates the key against current summary.items. Discard restores current criteria without a read. No automatic global reset, popup closing or global keyboard shortcut is supplied.

Consumers should retain the factory-registered object and read getters reactively. Spreading the fields into a new object loses the registered binding identity. Hosts can render summary/trigger affordances without mounting the editor. Verify state synchronization, guards, unchanged values, late validation and independent read errors.

See [reusable collection filters](../../guides/collection-filters.md) for ownership, examples and acceptance.
