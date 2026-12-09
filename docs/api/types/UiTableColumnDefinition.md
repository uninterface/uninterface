# UiTableColumnDefinition

Column meaning

## API

### Import

```ts
import type { UiTableColumnDefinition } from '@uninterface/uninterface'
```

### Declaration

```ts
import type { UiTextSource } from '@uninterface/uninterface'

export interface UiTableColumnDefinition<
  S extends string = string,
  K extends string = string,
> {
  readonly columnKey: string
  readonly label?: UiTextSource
  readonly sortBy?: S
  readonly preferredWidth?: number | string
  readonly minWidth?: number | string
  readonly spring?: boolean
  readonly resizable?: boolean
  readonly align?: 'left' | 'center' | 'right'
  readonly filterBy?: K
  readonly filterActive?: boolean
}
```

### Type parameters

| Type parameter | Meaning |
| --- | --- |
| `S` | Source sort keys that a column can request. Constrained to `string`. Defaults to `string`. |
| `K` | Business filter keys that can be associated with columns. Constrained to `string`. Defaults to `string`. |

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `columnKey` | `string` | Read-only. Stable identity for this column. |
| `label` | [`UiTextSource`](UiTextSource.md) | Optional. Read-only. Localizable caption of the column. |
| `sortBy` | `S` | Optional. Read-only. Source sort key used to request a sort on this column. |
| `preferredWidth` | `number \| string` | Optional. Read-only. Preferred width supplied to column sizing. |
| `minWidth` | `number \| string` | Optional. Read-only. Lower bound for the column width. |
| `spring` | `boolean` | Optional. Read-only. Whether this column can grow into remaining space. |
| `resizable` | `boolean` | Optional. Read-only. Whether the view exposes a user-controlled resize affordance. |
| `align` | `'left' \| 'center' \| 'right'` | Optional. Read-only. Alignment of content in this column. |
| `filterBy` | `K` | Optional. Read-only. Business query field associated with the column's filter. |
| `filterActive` | `boolean` | Optional. Read-only. Business-supplied applied state; arbitrary query values are not inferred. |

## Usage

`columnKey` is a nonempty stable business column identity. `label` is the plain-text header fallback; a label slot can supply rich noninteractive content. `sortBy` selects a declared sort key; `filterBy` associates a header filter with a filter-object key. Content remains independent: there is no mandatory record accessor. Filter association does not generate a filter editor or infer its business predicate.

The [binding helper](../functions/createUiTableColumnBinding.md) constrains `S` and `K` from its list binding and reads the definition reactively. Declarations must have unique identities within a table and a label or label slot; a binding cannot be overridden by competing local definition props. Definitions alone do not render, invoke a source, select a record or authorize editing.

The type, helper and dedicated column/table views are implemented. Widths accept positive pixel numbers or px/rem/em strings; defaults are preferred 12em, minimum 3em, spring true and resizable true. Alignment defaults to the backend. See [column allocation and alignment](../../guides/table-columns.md) for consumer obligations, interaction and observable verification. Verify localized label updates preserve identity and unsupported sort/filter keys fail compilation. See [the selected declaration contract](../../contracts/list-api.md#async-records-control-and-table).

Use `preferredWidth: "content"`, `minWidth: "content"` and `spring: false` for content-sized action columns. See [content sizing](../../guides/table-columns.md#content-sized-columns) for measurement and lifetime.

The label follows [reactive text-source rules](../../guides/text-sources.md) while identity stays stable.

`filterActive` is the business-supplied applied state of the column filter (false on omission), independent of whether the popup is open. It updates the indicator and accessible name; it never changes query criteria.

Sorting availability follows [`UiListOptions.sorting`](UiListOptions.md): the source's allowed keys and `single`/`multiple` mode. Column `sortBy` offers an association; it does not grant source support. Single mode replaces the prior clause when another column is sorted; multiple mode preserves the other ordered clauses. Omitted sorting configuration offers no user sorting. See [sorting capabilities](../../guides/collection-sorting.md).
