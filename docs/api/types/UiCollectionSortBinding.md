# UiCollectionSortBinding

A borrowed, producer-independent sorting editor contract.

## API

### Import

```ts
import type { UiCollectionSortBinding } from '@uninterface/uninterface'
```

### Declaration

```ts
import type { UiListQuery } from '@uninterface/uninterface'

export interface UiCollectionSortBinding {
  readonly target: 'collection-sort'
  readonly mode: 'single' | 'multiple'
  readonly fields: readonly {
    readonly key: string
    readonly label: string
  }[]
  readonly sort: UiListQuery['sort']
  readonly disabled: boolean
  setSort(sort: UiListQuery['sort']): Promise<boolean>
}
```

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `target` | `'collection-sort'` | Read-only. Identifies the collection-sort contract. |
| `mode` | `'single' \| 'multiple'` | Read-only. Whether the source permits one sort clause or ordered multi-sort. |
| `fields` | `readonly { readonly key: string; readonly label: string; }[]` | Read-only. Eligible sort keys and their resolved labels. |
| `sort` | [`UiListQuery`](UiListQuery.md)`['sort']` | Read-only. Current ordered sort clauses. |
| `disabled` | `boolean` | Read-only. Whether changes to sorting are blocked. |
| `setSort` | `(sort:` [`UiListQuery`](UiListQuery.md)`["sort"]) => Promise<boolean>` | Request the supplied sort order and report whether the request was accepted. |

## Usage

Fields describe source-supported keys with resolved business labels. `sort` is the live applied ordered query; empty means source default order. `setSort` replaces the complete sort intent while retaining filters and resetting pagination through its owning list. Invalid keys, directions, duplicates or cardinality must be rejected before mutation/request. Source failures remain owned by the list; false does not necessarily mean an unchanged query. Disabled/disposed bindings refuse interactions.

The [factory](../functions/createUiCollectionSortBinding.md) supplies this from a list without loading or owning its lifetime. Custom producers must fulfill the same constraints. Views never sort returned records themselves.

Verify table/panel synchronization, source order, single/multiple restrictions, live labels and no requests on mount/disclosure.
