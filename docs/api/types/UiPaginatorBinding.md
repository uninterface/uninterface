# UiPaginatorBinding

Producer-independent navigation for one list session  The control supplies this binding when pagination is configured. [`UiPaginator`](../components/UiPaginator.md), [`UiPaginatorSizeSelect`](../components/UiPaginatorSizeSelect.md) and [`UiPaginatorJumper`](../components/UiPaginatorJumper.md) independently borrow this binding.

## API

### Import

```ts
import type { UiPaginatorBinding } from '@uninterface/uninterface'
```

### Declaration

```ts
import type {
  UiListLoadErrorContext,
  UiListPaginationResult,
  UiListQuery,
  UiLoadErrorHandler,
} from '@uninterface/uninterface'

export interface UiPaginatorBinding<F = any, S extends string = string> {
  readonly target: 'paginator'
  readonly kind: 'numbered' | 'cursor'
  readonly requested: NonNullable<UiListQuery['pagination']>
  readonly accepted?: UiListPaginationResult
  readonly total?: number
  readonly pageCount?: number
  readonly range?: {
    readonly start: number
    readonly end: number
  }
  readonly pageSizes: readonly number[]
  readonly pending: boolean
  readonly disabled: boolean
  readonly error: Error | null
  readonly failedRead?: UiListLoadErrorContext<F, S>['placement']
  onLoadError(
    handler: UiLoadErrorHandler<UiListLoadErrorContext<F, S>>,
  ): () => void
  readonly canNext: boolean
  readonly canPrevious: boolean
  readonly canFirst: boolean
  readonly canJump: boolean
  readonly canChangeSize: boolean
  next(): Promise<boolean>
  previous(): Promise<boolean>
  first(): Promise<boolean>
  goTo(number: number): Promise<boolean>
  setPageSize(size: number): Promise<boolean>
  retry(): Promise<boolean>
}
```

### Type parameters

| Type parameter | Meaning |
| --- | --- |
| `F` | Business filter payload carried by the collection query. Defaults to `any`. |
| `S` | Source sort-key vocabulary. Constrained to `string`. Defaults to `string`. |

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `target` | `'paginator'` | Read-only. `'paginator'`; `'numbered' \| 'cursor'` |
| `kind` | `'numbered' \| 'cursor'` | Read-only. Identifies numbered or cursor navigation. |
| `requested` | `NonNullable<`[`UiListQuery`](UiListQuery.md)`['pagination']>` | Read-only. Intended request versus metadata attached to retained records |
| `accepted` | [`UiListPaginationResult`](UiListPaginationResult.md) | Optional. Read-only. Position represented by the most recently accepted page. |
| `total` | `number` | Optional. Read-only. Known matching total; numbered count only when known, zero for no matches |
| `pageCount` | `number` | Optional. Read-only. Total number of pages when the session can determine it. |
| `range` | `{ readonly start: number; readonly end: number; }` | Optional. Read-only. `{ start, end }` using accepted position/offset and count; both zero for empty; omitted for unknown cursor offset, accumulation or a range outside safe-integer precision |
| `pageSizes` | `readonly number[]` | Read-only. Shared allowed choices, empty when size changes are unavailable |
| `pending` | `boolean` | Read-only. Read activity, session restriction/disposal and read failure |
| `disabled` | `boolean` | Read-only. Whether view requests are blocked. |
| `error` | `Error \| null` | Read-only. Current read failure. |
| `failedRead` | [`UiListLoadErrorContext`](UiListLoadErrorContext.md)`<F, S>['placement']` | Optional. Read-only. Current failure placement when supplied by the producer. Use it to distinguish a failed append from a failed initial or replacement read in application-owned status content. |
| `canNext` | `boolean` | Read-only. Supported relative route, no pending request and no stale result |
| `canPrevious` | `boolean` | Read-only. Whether a previous route is available and can be requested. |
| `canFirst` | `boolean` | Read-only. Restart available after a result/failure, unless session-disabled |
| `canJump` | `boolean` | Read-only. Configured numbered random access, unless session-disabled |
| `canChangeSize` | `boolean` | Read-only. Configured size choices, unless session-disabled |
| `onLoadError` | `(handler:` [`UiLoadErrorHandler`](UiLoadErrorHandler.md)`<`[`UiListLoadErrorContext`](UiListLoadErrorContext.md)`<F, S>>) => () => void` | Subscribe to the list session's current failed reads |
| `next` | `() => Promise<boolean>` | Request the next available page or cursor route. |
| `previous` | `() => Promise<boolean>` | Request the previous available page or cursor route. |
| `first` | `() => Promise<boolean>` | Request the first position for the current query. |
| `goTo` | `(number: number) => Promise<boolean>` | Request an arbitrary numbered page when supported. |
| `setPageSize` | `(size: number) => Promise<boolean>` | Change to an allowed page size and restart at the first position. |
| `retry` | `() => Promise<boolean>` | Repeat the failed page read. |

## Usage

All request methods return `Promise<boolean>`: `next()`, `previous()`, `first()`, `goTo(number)`, `setPageSize(size)` and `retry()`. Relative navigation returns false when unavailable. Repeated relative requests are guarded synchronously; supported absolute jumps may supersede an older request. Unsupported jumps, unsupported sizes and out-of-known-range absolute requests reject rather than appearing successful. The initial empty numbered request may still be page 1.

First restarts at the configured position. Retry preserves the failed request rather than reverting to the accepted page. Cursor replacement supports provider-supplied previous routes; accumulation disables previous and exposes forward continuation/restart. No implicit history or remote-total inference is provided.

The binding has no items, independent writable page model or disposal operation. Borrowers use accepted metadata to label retained rows; unsupported optional displays must be omitted, never fabricated. Views must not claim “page 1 of 0,” manufacture cursor page numbers or reset focus merely because a request succeeds.

Verify two borrowers, repeat activation, requested/accepted separation, unknown totals, cursor totals without random access and zero matches. See [pagination usage](../../guides/lists.md#choose-pagination-from-actual-source-capabilities).

All observations above are readonly. Applications can render and localize their own statistics from total/range/pageCount/accepted/requested; there is no required statistics component. Render totals only when known, including zero. A known cursor total does not imply a page count or range.

## Load failures

Subscribe with `onLoadError(handler)` and keep the returned unsubscribe function. The handler receives the Error and the typed context for each current failed attempt. Pagination shares the list owner’s event stream. Accepted metadata remains inspectable through the binding. [`UiListLoadErrorContext`](UiListLoadErrorContext.md)
