# UiListPaginationOptions

Session pagination configuration

## API

### Import

```ts
import type { UiListPaginationOptions } from '@uninterface/uninterface'
```

### Declaration

```ts
export type UiListPaginationOptions = (
  | {
      readonly kind: 'numbered'
      readonly canJump: boolean
    }
  | {
      readonly kind: 'cursor'
      readonly initialCursor?: string | null
      readonly mode?: 'replace' | 'accumulate'
    }
) & {
  readonly pageSize: number
  readonly pageSizes?: readonly number[]
}
```

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `kind` | `"numbered" \| "cursor"` | Read-only. Select numbered page access or cursor continuation. |
| `canJump` | `boolean` | Read-only. Required for `'numbered'`. Declare whether the source accepts arbitrary page numbers. |
| `pageSize` | `number` | Read-only. Initial page size as a positive safe integer. |
| `pageSizes` | `readonly number[]` | Optional. Read-only. Allowed size choices. If supplied and nonempty, include `pageSize` and use unique positive safe integers. |
| `initialCursor` | `string \| null` | Optional. Read-only. Starting cursor for `'cursor'` pagination. Defaults to `null`. |
| `mode` | `"replace" \| "accumulate"` | Optional. Read-only. Cursor retention behavior. Defaults to `'replace'`. Use `'accumulate'` to retain appended chunks. |

### Variants

| Variant | Meaning |
| --- | --- |
| `numbered` | Choose a page size and declare whether arbitrary page jumps are supported. |
| `cursor` | Choose a page size and optionally an initial cursor and accumulation mode. |

## Usage

`pageSize` is required and positive. Optional `pageSizes` must be unique positive safe integers and include the initial size when nonempty. Omitted/empty choices disable size-changing requests. No library page-size default is invented.

Numbered mode starts at page 1 and requires an explicit declaration of arbitrary-page access. Cursor mode defaults to null initial cursor and page replacement. Accumulation retains chunks and disables previous navigation; `first` and `refresh` restart accumulation. Query/size changes always restart at the configured first position.

Configuration is copied/frozen for the session; live mode switches are unsupported. Multiple views borrow the same options. A known total does not change `canJump` or convert cursor navigation into numbered navigation.

Verify rejected invalid sizes, atomic restart, cursor replacement versus accumulation, and no extra load when borrowing [`UiPaginatorBinding`](UiPaginatorBinding.md).
