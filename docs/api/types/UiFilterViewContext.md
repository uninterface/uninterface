# UiFilterViewContext

`UiFilterViewContext<E extends { readonly pattern: string }>` contains readonly binding: UiCollectionFilterBinding, editor: E and presentation: UiFilterPresentationContext, plus submit(): Promise<UiFilterCommitResult> and clear(): UiFilterCommitResult. Unlike UiCollectionFilterViewContext.editor (a registered component), this editor is the typed pattern binding. Read properties reactively; do not destructure live observations into stale snapshots. Route completion through these operations to preserve applied events and popup behavior. Verify a custom component's editing, submission, context changes and owner-held drafts.

## API

### Import

```ts
import type { UiFilterViewContext } from '@uninterface/uninterface'
```

### Declaration

```ts
import type {
  UiCollectionFilterBinding,
  UiFilterCommitResult,
  UiFilterPresentationContext,
} from '@uninterface/uninterface'

export interface UiFilterViewContext<
  E extends {
    readonly pattern: string
  },
> {
  readonly binding: UiCollectionFilterBinding
  readonly editor: E
  readonly presentation: UiFilterPresentationContext
  submit(): Promise<UiFilterCommitResult>
  clear(): UiFilterCommitResult
}
```

### Type parameters

| Type parameter | Meaning |
| --- | --- |
| `E` | Editor or editor binding used by the composition. Constrained to `{ readonly pattern: string }`. |

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `binding` | [`UiCollectionFilterBinding`](UiCollectionFilterBinding.md) | Read-only. Filter state and actions exposed to the host. |
| `editor` | `E` | Read-only. Stable editor view. Render it once in the supplied context. |
| `presentation` | [`UiFilterPresentationContext`](UiFilterPresentationContext.md) | Read-only. Host context for label, summary, placement and submission behavior. |
| `submit` | `() => Promise<`[`UiFilterCommitResult`](UiFilterCommitResult.md)`>` | Validate and apply the draft through the host's submission path. |
| `clear` | `() =>` [`UiFilterCommitResult`](UiFilterCommitResult.md) | Apply the filter's clear action through the host. |

## Usage

See [built-in filters](../../guides/filter-patterns.md) and [filter adaptations](../../guides/filter-adaptations.md) for supported examples, ownership and observable checks.
