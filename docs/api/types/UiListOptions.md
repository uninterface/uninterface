# UiListOptions

Options for `createUiListControl<T, F, S>`  The business defines data and operations; the factory owns their UI orchestration.

## API

### Import

```ts
import type { UiListOptions } from '@uninterface/uninterface'
```

### Declaration

```ts
import type {
  UiListChange,
  UiListKey,
  UiListPaginationOptions,
  UiListQuery,
  UiListResult,
  UiListSorting,
} from '@uninterface/uninterface'

export interface UiListOptions<
  T,
  F = Record<string, unknown>,
  S extends string = string,
> {
  readonly itemKey: (item: T) => UiListKey
  readonly source: (
    query: UiListQuery<F, S>,
    context: {
      readonly signal: AbortSignal
    },
  ) => UiListResult<T> | Promise<UiListResult<T>>
  readonly query: Pick<UiListQuery<F, S>, 'filters' | 'sort'>
  readonly sorting?: UiListSorting<S>
  readonly pagination?: UiListPaginationOptions
  readonly selection?: 'single' | 'multiple'
  readonly disabled?: () => boolean
  readonly itemDisabled?: (item: T) => boolean
  readonly selectable?: (item: T) => boolean
  readonly removable?: (item: T) => boolean
  readonly activatable?: (item: T) => boolean
  readonly activate?: (item: T) => void | Promise<void>
  readonly create?: (item: T) => UiListChange<T> | Promise<UiListChange<T>>
  readonly update?: (
    key: UiListKey,
    item: T,
  ) => UiListChange<T> | Promise<UiListChange<T>>
  readonly remove?: (
    key: UiListKey,
  ) => UiListChange<T> | Promise<UiListChange<T>>
}
```

### Type parameters

| Type parameter | Meaning |
| --- | --- |
| `T` | Business record represented by the collection. |
| `F` | Business filter payload carried by the collection query. Defaults to `Record<string, unknown>`. |
| `S` | Source sort-key vocabulary. Constrained to `string`. Defaults to `string`. |

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `itemKey` | `(item: T) =>` [`UiListKey`](UiListKey.md) | Read-only. Extract stable, unique identity for each accepted record. |
| `query` | `Pick<`[`UiListQuery`](UiListQuery.md)`<F, S>, 'filters' \| 'sort'>` | Read-only. Initial filters and sort intent. |
| `source` | `(query:` [`UiListQuery`](UiListQuery.md)`<F, S>, context: { readonly signal: AbortSignal; }) =>` [`UiListResult`](UiListResult.md)`<T> \| Promise<`[`UiListResult`](UiListResult.md)`<T>>` | Read-only. Execute the query and return its processed result. Throw or reject on read failure. |
| `sorting` | [`UiListSorting`](UiListSorting.md)`<S>` | Optional. Read-only. Source sort keys and mode. Omission disables user sorting. |
| `pagination` | [`UiListPaginationOptions`](UiListPaginationOptions.md) | Optional. Read-only. Session pagination. Omit for a collection without pagination. |
| `selection` | `'single' \| 'multiple'` | Optional. Read-only. Selection mode. Omission disables selection. |
| `disabled` | `() => boolean` | Optional. Read-only. Report a live restriction on new session interactions. |
| `itemDisabled` | `(item: T) => boolean` | Optional. Read-only. Report a live restriction on this item’s actions and new selection. |
| `selectable` | `(item: T) => boolean` | Optional. Read-only. Allow selection for an individual item. Omission allows it when selection is configured. |
| `removable` | `(item: T) => boolean` | Optional. Read-only. Allow removal for an individual item. Omission allows it when removal is configured. |
| `activatable` | `(item: T) => boolean` | Optional. Read-only. Allow activation for an individual item. Omission allows it when activation is configured. |
| `activate` | `(item: T) => void \| Promise<void>` | Optional. Read-only. Run an independent item action without changing selection. |
| `create` | `(item: T) =>` [`UiListChange`](UiListChange.md)`<T> \| Promise<`[`UiListChange`](UiListChange.md)`<T>>` | Optional. Read-only. Persist a new record and return the confirmed change. |
| `update` | `(key:` [`UiListKey`](UiListKey.md)`, item: T) =>` [`UiListChange`](UiListChange.md)`<T> \| Promise<`[`UiListChange`](UiListChange.md)`<T>>` | Optional. Read-only. Persist a keyed record update and return the confirmed change. |
| `remove` | `(key:` [`UiListKey`](UiListKey.md)`) =>` [`UiListChange`](UiListChange.md)`<T> \| Promise<`[`UiListChange`](UiListChange.md)`<T>>` | Optional. Read-only. Persist a keyed removal and return the confirmed change. |

## Usage

Configuration and operation functions are session definitions: do not replace them after construction. Restrictions may read reactive business state. Query changes use control methods. No operation is inferred from the existence of a source; a read-only source requires no fake save or delete operation.

Abort is advisory. Sources that ignore it remain protected by request revisions. Business items keep their original references and must maintain stable identity. Query data is copied/frozen as described by [`UiListQuery`](UiListQuery.md).

Verify no source invocation during construction, correct source-query typing, independent permission changes, and removal/activation using the same producer-independent button contract as other actions. See [usage](../../guides/lists.md).

Source configuration controls column sort eligibility, mode and validation. See [sorting capabilities](../../guides/collection-sorting.md).