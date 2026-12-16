# createUiSearchFilterControl

Creates a reusable search filter session with its typed editor binding and registered default view.

## API

### Import

```ts
import { createUiSearchFilterControl } from '@uninterface/uninterface'
```

### Declaration

```ts
import type {
  UiLifetimeParticipation,
  UiCollectionFilterSource,
  UiSearchFilterControl,
  UiSearchFilterDefinition,
} from '@uninterface/uninterface'

export declare function createUiSearchFilterControl<F>(
  definition: UiSearchFilterDefinition<F>,
  source: UiCollectionFilterSource<F>,
  options?: UiLifetimeParticipation<UiSearchFilterControl>,
): UiSearchFilterControl
```

### Type parameters

| Type parameter | Meaning |
| --- | --- |
| `F` | Shape of the source's filter data. |

### Parameters

| Parameter | Type | Meaning |
| --- | --- | --- |
| `definition` | [`UiSearchFilterDefinition`](../types/UiSearchFilterDefinition.md)`<F>` | String criterion mapping, commit policy and optional text editor settings. |
| `source` | [`UiCollectionFilterSource`](../types/UiCollectionFilterSource.md)`<F>` | Owner of the current filter data and its updates. |
| `options` | [`UiLifetimeParticipation`](../types/UiLifetimeParticipation.md)`<`[`UiSearchFilterControl`](../types/UiSearchFilterControl.md)`>` | Optional lifetime and custom handlers. |

### Returns

| Return value | Meaning |
| --- | --- |
| [`UiSearchFilterControl`](../types/UiSearchFilterControl.md) | A search filter session with a typed editor and binding. Dispose it with the business owner. |

Pass a [lifetime binding](../types/UiLifetimeBinding.md) to dispose the control
when its activity ends. Optional custom `lifetimePolicy` handlers require a
binding. Inactivity alone preserves the session. [Lifetime contract](../../contracts/lifetime.md#participating-controls)

The business definition retains the existing filter contract and omits createEditor. Criterion: `string`. Optional codec/rules, placeholder and searchLabel. Ordinary consumers pass the resulting binding; they do not reconstruct fields/projections or native input wiring. Create once per business lifetime and dispose with its owner, independently of where its view is mounted.

The returned search binding exposes a typed editor alongside the [common filter contract](../types/UiCollectionFilterBinding.md). Render it with one active `UiCollectionFilter` view per session.

See [built-in filter patterns](../../guides/filter-patterns.md) for search completion, defaults and acceptance, and [filter adaptation contract](../../guides/filter-adaptations.md) for context-dependent presentation.
