# UiCollectionFilterViewContext

`UiCollectionFilterViewContext` is supplied by useUiCollectionFilter and UiCollectionFilter's default scoped slot.

## API

### Import

```ts
import type { UiCollectionFilterViewContext } from '@uninterface/uninterface'
```

### Declaration

```ts
import type {
  UiCollectionFilterBinding,
  UiFilterCommitResult,
  UiFilterPresentationContext,
} from '@uninterface/uninterface'
import type { Component } from 'vue'

export interface UiCollectionFilterViewContext {
  readonly binding: UiCollectionFilterBinding
  readonly editor: Component
  readonly presentation: UiFilterPresentationContext
  submit(): Promise<UiFilterCommitResult>
  clear(): UiFilterCommitResult
}
```

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `binding` | [`UiCollectionFilterBinding`](UiCollectionFilterBinding.md) | Read-only. Filter state and actions exposed to the host. |
| `editor` | `Component` | Read-only. Stable editor view. Render it once in the supplied context. |
| `presentation` | [`UiFilterPresentationContext`](UiFilterPresentationContext.md) | Read-only. Host context for label, summary, placement and submission behavior. |
| `submit` | `() => Promise<`[`UiFilterCommitResult`](UiFilterCommitResult.md)`>` | Validate and apply the draft through the host's submission path. |
| `clear` | `() =>` [`UiFilterCommitResult`](UiFilterCommitResult.md) | Apply the filter's clear action through the host. |

## Usage

Readonly reactive getters: binding: UiCollectionFilterBinding and presentation: UiFilterPresentationContext. submit(): Promise<UiFilterCommitResult> invokes binding.commit; clear(): UiFilterCommitResult invokes binding.clear. These routes emit the host's applied event for committed/unchanged results, allowing host-specific dismissal without making the editor know popup internals. Deactivated/unmounted/replaced views do not emit late applied events. Live changes use their policy and do not emit applied.

The editor owns native keyboard/form semantics and meaningful button labels. Do not destructure changing getter values into nonreactive snapshots. Verify injected descendants, custom scoped rendering, reactive context, one submit route and no late close after view removal.

See [reusable collection filters](../../guides/collection-filters.md) for ownership, examples and acceptance.

A custom default slot can wrap the registered `editor` once. See [the single-editor contract](../../guides/collection-filters.md#observable-verification) for the complete slot and lifetime rules.