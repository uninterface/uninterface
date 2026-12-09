# UiListPaginationResult

Authoritative source navigation metadata

## API

### Import

```ts
import type { UiListPaginationResult } from '@uninterface/uninterface'
```

### Declaration

```ts
export type UiListPaginationResult =
  | {
      readonly kind: 'numbered'
      readonly number: number
      readonly size: number
      readonly total?: number
      readonly hasNext?: boolean
    }
  | {
      readonly kind: 'cursor'
      readonly cursor: string | null
      readonly size: number
      readonly next: string | null
      readonly previous?: string | null
      readonly total?: number
      readonly offset?: number
    }
```

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `kind` | `"numbered" \| "cursor"` | Read-only. Identify the configured pagination mode served by this result. |
| `number` | `number` | Read-only. Required for `'numbered'`. Accepted one-based page number. |
| `size` | `number` | Read-only. Page size used for the request. |
| `total` | `number` | Optional. Read-only. Exact total matching the query, if known. |
| `hasNext` | `boolean` | Read-only. Required when `kind` is `'numbered'` and `total` is omitted. Indicates whether another numbered page is available. |
| `cursor` | `string \| null` | Read-only. Required for `'cursor'`. Echo the cursor used in the request. |
| `next` | `string \| null` | Read-only. Required for `'cursor'`. Next cursor or `null` at completion. |
| `previous` | `string \| null` | Optional. Read-only. Previous route for a cursor result. Omission indicates unavailability. `null` identifies the initial route. |
| `offset` | `number` | Optional. Read-only. Known absolute zero-based start of this cursor result. |

### Variants

| Variant | Meaning |
| --- | --- |
| `numbered` | Supply the one-based page number, size, and applicable continuation metadata. |
| `cursor` | Supply the requested cursor, size, next cursor, and optional position metadata. |

## Usage

Numbers/sizes are positive safe integers. Totals and offsets are nonnegative safe integers. Size must equal the request; kind must match the session. A source may correct a numbered page, for example after deletion, but it must remain within known bounds and its returned range must fit the total. With known total, supplied `hasNext` must agree with it. Without a total, numbered `hasNext` is required.

Cursor results echo the requested `cursor` exactly and always supply `next`: null declares completion. Omitted `previous` means unavailable; explicit null means the initial null route. The controller does not fabricate history. Optional offset enables a known absolute range in replacement mode. Cursor totals never enable arbitrary page jumps.

Metadata describes the accepted records and is published with them. Failures must not publish new totals or continuations. Verify unknown totals, zero results, contradictory metadata rejection and matching cursor context. See [`UiPaginatorBinding`](UiPaginatorBinding.md).
