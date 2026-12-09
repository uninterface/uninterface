# UiSearchResult

Search and candidate acceptance: `UiSearchResult`

## API

### Import

```ts
import type { UiSearchResult } from '@uninterface/uninterface'
```

### Declaration

```ts
export interface UiSearchResult<T = unknown> {
  readonly key: string
  readonly label: string
  readonly disabled: boolean
  readonly item: T
  readonly matchRanges?: readonly (readonly [start: number, end: number])[]
}
```

### Type parameters

| Type parameter | Meaning |
| --- | --- |
| `T` | Business item represented by the source result. Defaults to `unknown`. |

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `key` | `string` | Read-only. Stable identity from the configured key function. |
| `label` | `string` | Read-only. Display text for this result. |
| `disabled` | `boolean` | Read-only. Whether this result can be selected. |
| `item` | `T` | Read-only. Original result returned by the provider. |
| `matchRanges` | `readonly (readonly [start: number, end: number])[]` | Read-only. Optional start/end offsets of text matches in the label. |

## Ownership and implementation

See [candidate acceptance](../../contracts/search.md#custom-editors) for
the original provider item and the current, enabled result requirement.

`matchRanges` carries optional `[start, end)` UTF-16 offsets into `label`. Default suggestion rendering emphasizes these ranges and keeps the full accessible label. Invalid ranges are ignored and overlapping ranges are combined.

## Observable verification

Check that highlighting preserves the accessible label. Verify that accepting
a current, enabled candidate in a custom editor supplies its original item.
