# createUiRangeFilterControl

Creates a reusable range filter session with its typed editor binding and registered default view.

## API

### Import

```ts
import { createUiRangeFilterControl } from '@uninterface/uninterface'
```

### Declaration

```ts
import type {
  UiLifetimeParticipation,
  UiCollectionFilterSource,
  UiRangeFilterControl,
  UiRangeFilterDefinition,
} from '@uninterface/uninterface'

export declare function createUiRangeFilterControl<F, T>(
  definition: UiRangeFilterDefinition<F, T>,
  source: UiCollectionFilterSource<F>,
  options?: UiLifetimeParticipation<UiRangeFilterControl<NoInfer<T>>>,
): UiRangeFilterControl<T>
```

### Type parameters

| Type parameter | Meaning |
| --- | --- |
| `F` | Shape of the source's filter data. |
| `T` | Business type of each bound in the range. |

### Parameters

| Parameter | Type | Meaning |
| --- | --- | --- |
| `definition` | [`UiRangeFilterDefinition`](../types/UiRangeFilterDefinition.md)`<F, T>` | Bound codec and comparison, criterion mapping, commit policy and optional editor settings. |
| `source` | [`UiCollectionFilterSource`](../types/UiCollectionFilterSource.md)`<F>` | Owner of the current filter data and its updates. |
| `options` | [`UiLifetimeParticipation`](../types/UiLifetimeParticipation.md)`<`[`UiRangeFilterControl`](../types/UiRangeFilterControl.md)`<NoInfer<T>>>` | Optional lifetime and custom handlers. |

### Returns

| Return value | Meaning |
| --- | --- |
| [`UiRangeFilterControl`](../types/UiRangeFilterControl.md)`<T>` | A range filter session with a typed editor and binding. Dispose it with the business owner. |

Pass a [lifetime binding](../types/UiLifetimeBinding.md) to dispose the control
when its activity ends. Optional custom `lifetimePolicy` handlers require a
binding. Inactivity alone preserves the session. [Lifetime contract](../../contracts/lifetime.md#participating-controls)

The business definition retains the existing filter contract and omits createEditor. Criterion: `UiFilterRange<T>`. Required bound codec and finite comparator; optional invalidRange, whole-range rules, bound labels/placeholders, inputmode and action labels. Ordinary consumers pass the resulting binding; they do not reconstruct fields/projections or native input wiring. Create once per business lifetime and dispose with its owner, independently of where its view is mounted.

The returned range binding exposes a typed editor alongside the [common filter contract](../types/UiCollectionFilterBinding.md). Render it with one active `UiCollectionFilter` view per session.

See [built-in filter patterns](../../guides/filter-patterns.md) for range completion, defaults and acceptance, and [filter adaptation contract](../../guides/filter-adaptations.md) for context-dependent presentation.
