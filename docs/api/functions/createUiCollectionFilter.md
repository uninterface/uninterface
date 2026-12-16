# createUiCollectionFilter

Creates a business-owned filter session.

## API

### Import

```ts
import { createUiCollectionFilter } from '@uninterface/uninterface'
```

### Declaration

```ts
import type {
  UiLifetimeParticipation,
  UiCollectionFilterControl,
  UiCollectionFilterDefinition,
  UiCollectionFilterSource,
} from '@uninterface/uninterface'

export declare function createUiCollectionFilter<F, V>(
  definition: UiCollectionFilterDefinition<F, V>,
  source: UiCollectionFilterSource<F>,
  options?: UiLifetimeParticipation<UiCollectionFilterControl>,
): UiCollectionFilterControl
```

### Type parameters

| Type parameter | Meaning |
| --- | --- |
| `F` | Shape of the source's filter data. |
| `V` | Value edited by this filter. |

### Parameters

| Parameter | Type | Meaning |
| --- | --- | --- |
| `definition` | [`UiCollectionFilterDefinition`](../types/UiCollectionFilterDefinition.md)`<F, V>` | Filter identity, editor factory, criterion mapping and commit policy. |
| `source` | [`UiCollectionFilterSource`](../types/UiCollectionFilterSource.md)`<F>` | Owner of the current filter data and its updates. |
| `options` | [`UiLifetimeParticipation`](../types/UiLifetimeParticipation.md)`<`[`UiCollectionFilterControl`](../types/UiCollectionFilterControl.md)`>` | Optional lifetime and custom handlers. |

### Returns

| Return value | Meaning |
| --- | --- |
| [`UiCollectionFilterControl`](../types/UiCollectionFilterControl.md) | An owned filter session with a reactive binding and commit, clear and disposal operations. |

Pass a [lifetime binding](../types/UiLifetimeBinding.md) to dispose the control
when its activity ends. Optional custom `lifetimePolicy` handlers require a
binding. Inactivity alone preserves the session. [Lifetime contract](../../contracts/lifetime.md#participating-controls)

Creates the editor once in an owned effect scope; does not read data remotely or require a mounted Vue view. Binding observations are reactive getters. Explicit commit coalesces concurrent submissions for the same draft, validates once and transforms the latest query. Live/debounced changes supersede earlier scheduled/validation work. Definition key must be nonempty; debounce must be finite/nonnegative.

The owner disposes the session directly or through its lifetime. A borrowed view does not own lifetime. Disposed operations are unavailable and late results cannot write. External changes to the same criterion replace draft/baseline; unrelated changes do not. Exceptions reject explicit commit and populate binding.error; background live errors are recorded. Fields/editors must expose reactive changes through the documented protocol.

## Observable verification

Verify no initialization reads, one read per effective commit, invalid/unchanged/stale guards, clearing, source failure ownership and disposal.

See [reusable collection filters](../../guides/collection-filters.md) for ownership, examples and acceptance.
