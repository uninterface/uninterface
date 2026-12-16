# UiCollectionEditorOptions

`UiCollectionEditorOptions<T, E extends UiListValueEditor<T>, F = Record<string, unknown>, S extends string = string>`

## API

### Import

```ts
import type { UiCollectionEditorOptions } from '@uninterface/uninterface'
```

### Declaration

```ts
import type {
  UiListOptions,
  UiListQuery,
  UiListResult,
  UiListValueControl,
  UiListValueEditor,
} from '@uninterface/uninterface'

import type { UiLifetimeParticipation, UiCollectionEditorControl } from '@uninterface/uninterface'

export type UiCollectionEditorOptions<
  T,
  E extends UiListValueEditor<T>,
  F = Record<string, unknown>,
  S extends string = string,
> = UiLifetimeParticipation<UiCollectionEditorControl<NoInfer<T>, NoInfer<E>, NoInfer<F>, NoInfer<S>>> & {
  value: UiListValueControl<T, E>
  createItem?: () => T | Promise<T>
  disabled?: () => boolean
  presentation?: Pick<
    UiListOptions<T, F, S>,
    'query' | 'sorting' | 'pagination'
  > & {
    project(items: readonly T[], query: UiListQuery<F, S>): UiListResult<T>
  }
}
```

### Type parameters

| Type parameter | Meaning |
| --- | --- |
| `T` | Business record represented by the collection. |
| `E` | Editor or editor binding used by the composition. Constrained to [`UiListValueEditor`](UiListValueEditor.md)`<T>`. |
| `F` | Business filter payload carried by the collection query. Defaults to `Record<string, unknown>`. |
| `S` | Source sort-key vocabulary. Constrained to `string`. Defaults to `string`. |

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `value` | [`UiListValueControl`](UiListValueControl.md)`<T, E>` | Required borrowed [`UiListValueControl`](UiListValueControl.md); remains the only editable membership/draft/baseline owner |
| `createItem` | `() => T \| Promise<T>` | Optional. Business factory for a fresh keyed draft; called only on accepted Add activation |
| `disabled` | `() => boolean` | Optional. Additional business restriction; ending it never removes a value/form lock |
| `presentation` | `Pick<`[`UiListOptions`](UiListOptions.md)`<T, F, S>, 'query' \| 'sorting' \| 'pagination'> & { project(items: readonly T[], query:` [`UiListQuery`](UiListQuery.md)`<F, S>):` [`UiListResult`](UiListResult.md)`<T>; }` | Optional. Local query configuration and synchronous `project(items, query):` [`UiListResult`](UiListResult.md)`<T>` |
| `lifetime` | [`UiLifetimeBinding`](UiLifetimeBinding.md) | Read-only. Optional binding for automatic disposal. |
| `lifetimePolicy` | [`UiLifetimeParticipation`](UiLifetimeParticipation.md) policy | Read-only. Optional custom callbacks. Requires a binding. |

## Usage

Presentation declares `query`, optional `sorting` and `pagination` using UiListOptions semantics. Omission presents the complete full-order projection with no sorting/pagination. A project callback selects/orders/pages the supplied typed items; return those item objects unchanged. It must not fetch, edit drafts or validate. Unknown/copied/reconstructed items reject the source read and use normal list error state. Supported examples include `items.filter(...)`, sorted copies of the array and page slices. Declare accurate result completeness/pagination; views do not run another query pipeline.

Core shares `value.itemKey` rather than asking for another identity rule. Construction/formatting failures retain existing membership. A late factory is abandoned when the controller/value ends, a restriction appears or the raw draft changes while it is awaited. The factory must not mutate the active session. Cancellation prevents later insertion; it does not undo external business side effects.

Verify key identity, filtered hidden-child retention, complete parent validation, errors without partial insertion and asynchronous factory cancellation. [Usage](../../guides/collection-editors.md).
