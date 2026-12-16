# createUiChoiceFilterControl

Creates a reusable choice filter session with its typed editor binding and registered default view.

## API

### Import

```ts
import { createUiChoiceFilterControl } from '@uninterface/uninterface'
```

### Declaration

```ts
import type {
  UiLifetimeParticipation,
  UiChoiceFilterControl,
  UiChoiceFilterDefinition,
  UiCollectionFilterSource,
} from '@uninterface/uninterface'

export declare function createUiChoiceFilterControl<
  F,
  V extends string | readonly string[],
>(
  definition: UiChoiceFilterDefinition<F, V>,
  source: UiCollectionFilterSource<F>,
  options?: UiLifetimeParticipation<UiChoiceFilterControl<NoInfer<V>>>,
): UiChoiceFilterControl<V>
```

### Type parameters

| Type parameter | Meaning |
| --- | --- |
| `F` | Shape of the source's filter data. |
| `V` | Choice criterion type, either a string key or a readonly array of string keys. |

### Parameters

| Parameter | Type | Meaning |
| --- | --- | --- |
| `definition` | [`UiChoiceFilterDefinition`](../types/UiChoiceFilterDefinition.md)`<F, V>` | Business choice pattern, available entries, criterion mapping and commit policy. |
| `source` | [`UiCollectionFilterSource`](../types/UiCollectionFilterSource.md)`<F>` | Owner of the current filter data and its updates. |
| `options` | [`UiLifetimeParticipation`](../types/UiLifetimeParticipation.md)`<`[`UiChoiceFilterControl`](../types/UiChoiceFilterControl.md)`<NoInfer<V>>>` | Optional lifetime and custom handlers. |

### Returns

| Return value | Meaning |
| --- | --- |
| [`UiChoiceFilterControl`](../types/UiChoiceFilterControl.md)`<V>` | A choice filter session with a typed editor and binding. Dispose it with the business owner. |

Pass a [lifetime binding](../types/UiLifetimeBinding.md) to dispose the control
when its activity ends. Optional custom `lifetimePolicy` handlers require a
binding. Inactivity alone preserves the session. [Lifetime contract](../../contracts/lifetime.md#participating-controls)

The business definition retains the existing filter contract and omits createEditor. Criterion: `V extends string | readonly string[]`. selection matches the criterion (single/string or multiple/array), options supplies UiEntrySource; optional rules, applyLabel and clearLabel. Ordinary consumers pass the resulting binding; they do not reconstruct fields/projections or native input wiring. Create once per business lifetime and dispose with its owner, independently of where its view is mounted.

The returned choice binding exposes a typed editor alongside the [common filter contract](../types/UiCollectionFilterBinding.md). Render it with one active `UiCollectionFilter` view per session.

See [built-in filter patterns](../../guides/filter-patterns.md) for choice completion, defaults and acceptance, and [filter adaptation contract](../../guides/filter-adaptations.md) for context-dependent presentation.
