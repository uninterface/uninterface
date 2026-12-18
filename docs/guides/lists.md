# List sessions and sources

A list session coordinates a collection of business records: its accepted results, requested query, selection, pagination and item operations. Business code supplies identity, query meaning, persistence and permissions. The session owns UI state; a borrowing presentation must not own another copy of that state.

The control, source helper, column bindings and [`UiList`](../api/components/UiList.md)/[`UiTable`](../api/components/UiTable.md)/[`UiTableColumn`](../api/components/UiTableColumn.md)/[`UiPaginator`](../api/components/UiPaginator.md)/[`UiPaginatorSizeSelect`](../api/components/UiPaginatorSizeSelect.md)/[`UiPaginatorJumper`](../api/components/UiPaginatorJumper.md) are implemented with a supporting backend. Shared DOM checks cover query/selection/action synchronization and retained editors. Presentation acceptance also requires browser geometry, focus and assistive-technology checks; controller and DOM passes alone do not establish these. The [child-collection/form bridge](editable-collections.md) is implemented. See the [presentation contract](../contracts/list-view-decisions.md) for selected behavior and limits.

## Own one session

Create the control inside the business composition that owns its lifetime. By default the owner loads explicitly and calls `dispose()` when the session ends. An [activity lifetime](lifetimes.md) can own disposal. An optional [activation policy](../api/types/UiListOptions.md#lifetime-policies) can start a read during construction. Borrowing a view binding never invokes the source.

```ts
import { onMounted, onScopeDispose } from 'vue'
import { createUiListControl } from '@uninterface/uninterface'

interface Order { id: string; amount: number }
interface Filters { minimum: number }

const orders = createUiListControl<Order, Filters, 'amount'>({
  itemKey: order => order.id,
  sorting: { mode: 'multiple', keys: ['amount'] },
  query: { filters: { minimum: 0 }, sort: [] },
  async source(query, { signal }) {
    const response = await fetch('/orders', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(query),
      signal,
    })
    if (!response.ok) throw new Error('Orders unavailable')
    const items: Order[] = await response.json()
    return { items, complete: true }
  },
})
onMounted(() => orders.refresh())
onScopeDispose(() => orders.dispose())
```

The endpoint in this example returns all matches. Applications must validate external response data at their service boundary. The controller validates identity and pagination metadata; it does not validate the domain fields of each record.

A source returning a result directly settles in the same turn; it does not leave a loading frame between local projection updates. A promised source retains pending/loading behavior until it settles. This distinction keeps synchronous editable projections from interrupting native focus or invoking blur formatting. Both forms retain the same result validation, failure and supersession rules.

`refresh()` resolves to whether its result was accepted. Source exceptions become `state.error`; they do not replace retained results with an empty list. Superseded or disposed requests resolve `false` even if the source ignores cancellation. Unsupported owner operations and invalid query/configuration arguments reject or throw. See [`UiListControl`](../api/types/UiListControl.md).

Accepted membership arrays and query snapshots are immutable. Business item objects retain their identity and are not deep-cloned or frozen. Do not change their keys or mutate them through a view. Supply canonical replacements through `applyConfirmed`, or update the model and refresh deliberately.

## Translate the query once

`setQuery({ filters, sort })` makes one request, restarting pagination at its initial position. Sort descriptors are ordered and use a business vocabulary. A source is responsible for their meaning. Backend widgets must not filter, sort or slice the returned records again. The business integration must expose only sorting supported by its source. See [sorting capabilities](collection-sorting.md) for allowed keys, single/multiple levels and enforcement of initial, programmatic and header requests.

Queries snapshot plain objects, arrays, finite numbers, strings, booleans, null and undefined. Encode dates as strings and identifiers as ordinary data. Functions, class instances, cyclic objects and nonfinite numbers are rejected. This prevents a caller changing a nested filter after dispatch from silently changing the meaning of the accepted result.

For complete local data, use [createUiLocalListSource](../api/functions/createUiLocalListSource.md):

```ts
import { createUiLocalListSource } from '@uninterface/uninterface'

const source = createUiLocalListSource<Order, Filters, 'amount'>({
  items: () => savedOrders.value,
  matches: (order, filters) => order.amount >= filters.minimum,
  compare: { amount: (left, right) => left.amount - right.amount },
})
```

The helper observes the model only when called. It filters, stably sorts, then optionally pages a copied membership array, preserving item identity. It does not watch the model, grant editing rights, synchronize a parent form or automatically refresh after a write. The owner chooses when to refresh. Local numbered pagination clamps an out-of-range requested page after deletion; remote sources must supply their own authoritative correction.

## Choose pagination from actual source capabilities

UiPaginator uses native toolkit pagination for known page bounds with supported jumps. Backends choose compatible native pagination components or supply their own presentation. Business consumers keep the same binding and do not select toolkit widgets. Cursor/unknown-total/non-jump sources retain capability-appropriate navigation. Native widgets do not own data fetching or silently correct a retained page after deletion; the session/source owns reconciliation.

Numbered pagination requires a page size and explicit `canJump`. The source returns a known matching `total`, or an explicit `hasNext` when the total is unknown. Full pages alone do not establish another page. Optional `pageSizes` belong to the session, so multiple borrowers cannot introduce conflicting size choices.

Cursor pagination returns opaque `next` and optional `previous` continuations. `next: null` declares the end; omitted `previous` means no previous route. `previous: null` explicitly routes to the initial null cursor. A known total does not confer random access. No cursor history is synthesized. See [`UiListPaginationOptions`](../api/types/UiListPaginationOptions.md) and [`UiPaginatorBinding`](../api/types/UiPaginatorBinding.md).

`state.query` describes the requested position. `state.result.query` and `pagination.accepted` describe the retained records. On failure they remain different until retry, restart or another successful destination. Label retained records using accepted metadata. A successful zero-result numbered source has page count zero; a presentation must avoid “page 1 of 0.”

## Accumulate continuation results

Set cursor `mode: 'accumulate'` to retain accepted chunks. Use an explicit first `refresh()` or an activation policy. Subsequent `bindings.list.loadMore()` requests append through the controller; duplicate triggers while pending return `false`. Matching keys replace their values at their existing positions; new keys append in response order.

Append failure preserves all records and the failed cursor. Automatic `loadMore()` stops; explicit `retry()` retries that cursor. Repeated continuations or nonterminal chunks with no new identities produce a retryable error instead of an automatic loop. An empty terminal chunk can complete a collection. Refresh, filter, sort and page-size changes restart accumulation; late old chunks cannot join the new results.

If [`cancel-reads`](../api/types/UiListOptions.md#lifetime-policies) interrupts
an append retry, the list restores the original error and retry action without
another load error event. On return, call `retry()` to resume at the failed
cursor with all accepted chunks intact. Leave activation refresh off to
preserve that position. An ordinary interrupted append with no prior failure
can resume through `loadMore()`.

Completion of traversal is distinct from claiming a complete matching collection. A non-null initial cursor may start partway through a source. The result is marked complete at the terminal chunk only when its accumulated length equals a known total, or traversal began at the null initial cursor with an unknown total. There is no automatic item eviction or virtualization.

Set the boolean `infinite` prop on [`UiCollectionView`](../api/components/UiCollectionView.md), [`UiList`](../api/components/UiList.md) or [`UiTable`](../api/components/UiTable.md) in a bounded vertical scroll allocation. Its backend reports actual near-end/visibility observations; core allows at most three successful automatic chunks per near-end episode. Genuine scroll gestures (including keyboard scrolling), resize or threshold reentry renew the budget, while visibility changes and remounting do not. Infinite views have no Load more action. Their named scrollport is keyboard-operable; End, Page Down and equivalent scrolling gestures can request continuation even at an underfilled boundary. Continuation resumes after an explicit retry from the owning application. No [`UiPaginator`](../api/components/UiPaginator.md) is needed. Verify actual scrolling geometry, retained reading position and keyboard continuation in the consuming application.

## Keep selection and item actions separate

Selection is optional and stores string or finite numeric keys. It survives paging, filtering and same-key replacement. `selectPage` changes only eligible accepted keys and requires multiple selection. Unloaded keys cannot be newly selected; existing retained keys can be deselected. Confirmed removal clears that key. Business eligibility and item/session restrictions are live callbacks.

`bindings.list.context(key)` supplies the current accepted item, selected state, permissions, pending/error observations and optional `UiButtonBinding` actions. Its remove button invokes the configured operation and owns duplicate guards, loading and error state. Retrying an item operation means invoking its action again; list `retry()` retries a read. Activation, selection and removal are separate; none makes the whole row implicitly interactive. Item restrictions govern controller interactions, not arbitrary links or content inside a business item.

The control rechecks eligibility after it publishes pending. Return the business decision from `disabled`, `itemDisabled`, `removable` or `activatable` as applicable. Eligibility callbacks can run more than once for one intent. Use them as predicates. [Item-action contract](../api/types/UiListControl.md)

```ts
const saved = await saveOrder(draft)
orders.applyConfirmed({
  kind: 'upsert',
  item: saved,
  reconciliation: {}, // Explicit assertion: existing membership/order unchanged.
})
```

Use that assertion only when the business integration knows membership and order remain correct. Known insertion requires an index; exclusion is explicit. A membership change to a result with a known total requires an authoritative new total. Page overflow is rejected; use unknown reconciliation and refresh when a complete replacement window is needed. [`UiListChange`](../api/types/UiListChange.md) defines these cases.

With `reconciliation: 'unknown'`, an existing canonical record can replace its old value, but a new record is not inserted at a guessed position. Confirmed removal hides the known key. The result becomes stale, totals/offset knowledge is cleared, and the owner decides when to refresh. Neither route silently refetches. Confirmed updates invalidate older reads even when those reads ignore cancellation.

For operations dispatched by the control, known placement and totals apply to the accepted query at dispatch. When the accepted query at completion differs, the control uses unknown reconciliation.

## Verify ownership and outcomes

Verify one source call per query transition, unchanged item identity through local projection, separate requested/accepted positions after failure, retained selection, one operation per action activation and no late publication after disposal. Race tests should control promise resolution rather than sleep. Presentation acceptance additionally needs real keyboard, naming, focus, scrolling, localization and status-announcement checks; it cannot be inferred from these control guarantees.

Nested child editing needs an explicit bridge for full-draft validation, raw input, baseline/reset, locks, key reconciliation and editor lifetime. Use [createUiListValueControl](../api/functions/createUiListValueControl.md) and the [editable-collections guide](editable-collections.md). Do not substitute projected-array writes or per-view child forms for that integration.


## Borrowing views

```vue
<UiTable :binding="orders.bindings.list" aria-label="Orders">
  <UiTableColumn :binding="amountColumn">
    <template #default="{ item }">{{ item.amount }}</template>
  </UiTableColumn>
</UiTable>
<UiList :binding="orders.bindings.list" aria-label="Order summaries" column-width="18rem">
  <template #default="{ item }">{{ item.amount }}</template>
</UiList>
<UiPaginator :binding="orders.bindings.paginator!" aria-label="Order pages" />
```

Create amountColumn with `createUiTableColumnBinding(orders.bindings.list, () => ({ columnKey: 'amount', label: 'Amount', sortBy: 'amount' }))`, using the source's declared `amount` sort key above. A sort key need not be a record property. A direct UiTableColumn declaration instead uses an explicit Vue generic annotation. The business owns labels, filter editors and cell content; it supplies no backend-specific CSS or toolkit definitions.

Use `height="full" scroll="vertical"` only inside a definite parent height. `columns` requests an exact count; `column-width` requests a preferred minimum and collapses to the available width. Column declarations must be synchronous and remain inside their table host. Reusable business components are supported without inspecting their internals.

Verify simultaneous table/list/paginators share one load/query/selection authority, nested actions invoke once, source processing occurs once, arbitrary editor drafts survive column reorder, and removing a view does not dispose the owner. Visual/scroll/focus and assistive-technology checks remain separate from DOM evidence.

## Application examples and observable workflows

Define fields and actions once with [`UiCollectionField`](../api/components/UiCollectionField.md) and [`UiCollectionButton`](../api/components/UiCollectionButton.md), then borrow the same list binding in tables and cards. Use [`UiCollectionHeader`](../api/components/UiCollectionHeader.md) for search and creation actions, and [`UiCollectionFooter`](../api/components/UiCollectionFooter.md) for accepted range, page size, pagination and Go to page. Let the source perform filtering, sorting and paging once. See [collection views](collection-views.md) for presentation and action ownership.

Use known reconciliation only when the service can describe the accepted window. A same-key edit or insertion into a partially filled last page can update without refetching. If unseen rows are needed to describe the result, use unknown reconciliation and offer Refresh. Known deletion can leave a shorter accepted page until refreshed. Selection follows stable keys through record replacement and presentation changes.

For cursor accumulation, give the collection a bounded body and use the `infinite` prop. Scroll near the end with pointer, touch and keyboard and verify that the view requests continuation with no paginator or invented total. A failed append retains accepted rows and offers application-authored recovery through the continuation slot or owner. Terminal metadata stops automatic loading. Confirmed writes can invalidate cursor positions, requiring a fresh query. Hiding the view pauses observation while the owner retains its session.

For a paged collection that opens an editor, keep search and pagination in the outer list. Successful save can refresh that query so membership, counts and visible records reflect the accepted result. Failure keeps the editor and its draft open. Verify that a record that no longer matches the current filter leaves the results after refresh. See [editable collections](editable-collections.md) for full-draft ownership and [editing in modals](form-modals.md) for save and dismissal policy.

For an unpaged list of saved attachments, apply canonical descriptors returned by successful saves and route removal through item-context actions. Keep pending file drafts and preview lifetimes with their owners. See [file summaries](files.md#file-summary-presentations).

Verify one source call per accepted query action, no extra reads from mounting additional views, selection and query retention across view changes, immediate known reconciliation, explicit retry and cleanup when the owner ends. In a browser, check keyboard, focus, geometry and zoom. Use assistive technology for status announcements.

## Column allocation

Use preferredWidth, minWidth, spring, resizable and align on direct or bound UiTableColumn definitions. See [table column sizing and alignment](table-columns.md) for responsive allocation, drag/keyboard interaction, explicit overflow and consumer obligations.

## Counts and table actions

A successful list/table does not display “N items loaded” by default. Use showSummary only when that generic visible summary serves the workflow; loading, empty/error/stale states and accessibility announcements remain independent. Paginators can already display the range and matching total. UiTable also supports #footer="{ count }" for business counts and actions, arranged with UiLayout. The invoice line footer puts the item count at start and Add line at end; it has no pagination or search. Its read-only line amount is quantity × unit amount using typed values, with the existing provisional-total warning when inputs are invalid. Only the mobile line table explicitly allows horizontal scrolling.

## Compose pagination controls independently

[`UiPaginator`](../api/components/UiPaginator.md) renders only first/previous/pages/next/last. [`UiPaginatorSizeSelect`](../api/components/UiPaginatorSizeSelect.md) and [`UiPaginatorJumper`](../api/components/UiPaginatorJumper.md) borrow the same binding and work without a paginator ancestor. No showTotal/showRange/showPageSize flags or addition slots are provided. Each borrower stays independent of the session lifetime and never loads merely because it mounts.

```vue
<UiLayout>
  <span v-if="pages.range && pages.total !== undefined">
    {{ t('orders.range', { start: pages.range.start, end: pages.range.end, total: pages.total }) }}
  </span>
  <UiLayout direction="horizontal" wrap align="center">
    <UiPaginator :binding="pages" aria-label="Order pages" />
    <UiPaginatorSizeSelect :binding="pages" />
    <UiPaginatorJumper :binding="pages" />
  </UiLayout>
</UiLayout>
```

Here pages is orders.bindings.paginator!, and t is the application's localization function. Statistics are ordinary business text using readonly accepted metadata, not additional components. Layout owns arrangement. Backends keep control surfaces at the same or similar normal height, with inline jumper labels; no business CSS is required. Verify known/unknown totals, optional component omission, shared navigation/size state, local jump validation and no mount/remount requests.


## Height and scrolling

The parent owns height allocation; UiList/UiTable own their overflow policy. A content-height collection grows with its rows and leaves vertical scrolling to an ancestor. A full-height collection consumes an already bounded parent and automatically scrolls its rows internally. Setting full height alone does not bound an otherwise unbounded page. Use a full-height region/layout allocation when the collection should occupy the remaining viewport space; do not put it inside an unbounded content-height card and expect a viewport to be invented.

| Height | Scroll request | Result |
| --- | --- | --- |
| `content` (default) | omitted / `none` | No internal scrolling; parent owns vertical overflow |
| `content` | `horizontal` | Horizontal scrolling allowed; rows expand vertically |
| `full` | omitted / `none` / `vertical` | Internal vertical scrolling; no horizontal scrollbar |
| `full` | `horizontal` / `both` | Internal scrolling on both axes |

`vertical`/`both` with content height is rejected. Bounded tables automatically keep headers visible where supported. Pinning applies within the collection, not to the whole page. Horizontally scrolling headers move with their columns. Lists have no generated header to pin. Footer pinning is not part of this rule.

Backends set each overflow axis explicitly; a shorthand `overflow: auto` must not implicitly enable the other axis. Content-height horizontal scrollports suppress the vertical scrollbar while retaining full row height; bounded scrollports suppress the horizontal scrollbar unless permitted. Native toolkit scrollports are allowed, with accessible naming, focus and continuation observation attached to the actual scrolling element.

Observable checks: use enough rows to exceed the allocation; the bounded collection stays within its assigned height while rows move on vertical scroll and the table header stays visible. Removing full height restores natural height without a vertical scrollbar. Test horizontal permission independently in both modes, resize the allocation, and verify the last row, footer, focus, selection and editor state remain reachable/preserved. Browser tests cover the axis matrix, row/header movement, resize and last-row reachability; existing collection tests separately exercise focus/editor behavior. DOM tests verify mode normalization and native option wiring, not geometry.

## Read failures and recovery

[`UiList`](../api/components/UiList.md), [`UiTable`](../api/components/UiTable.md) and [`UiCollectionView`](../api/components/UiCollectionView.md) use `#empty="{ cause }"` for a
failed initial read or replacement, including a same-query refresh. The
cause is `error`. The requested query stays selected and the view hides
previous rows and counts. The control keeps the last accepted snapshot,
selection and independent editor drafts. An explicit read of a previous
query can show its records again. [`UiPaginator`](../api/components/UiPaginator.md) continues to use the last
accepted page and bounds for navigation. Keep the result count in the
application's information area hidden while the main read has failed.
In the [table footer](../api/components/UiTable.md#footer-and-summaries),
show count content only when the slot supplies a defined `count`.
Independent footer actions remain mounted.

A failed append keeps accepted records and scroll position. The view
shows localized continuation feedback or renders `#infinity-error`.
Automatic continuation stops until recovery. Call `retry()` to repeat the
failed query and cursor. A new read clears the current failure. A
successful read that has zero records uses `no-data` unless the source
supplies `emptyCause: 'no-match'` based on the actual search or filter.

```mermaid
flowchart TD
  accTitle: List read failure and retry
  accDescr: Initial and replacement failures hide rows and counts. Append failures keep accepted rows and scroll position. An explicit retry repeats the failed request.
  Failed["Read fails"] --> Kind{"What kind of read failed?"}
  Kind -->|Initial or replacement| Empty["Show #empty with cause error and hide rows and counts"]
  Kind -->|Append| Keep["Keep rows and scroll position and pause automatic continuation"]
  Keep --> Feedback["Show continuation feedback or #infinity-error"]
  Empty --> Retry["On retry, repeat the failed query and its cursor if present"]
  Feedback --> Retry
```

Use the owner's `onLoadError` or a view's `@load-error` to handle a failure
per attempt. Both receive the Error and `{ placement, query }` with the frozen
requested query. List and paginator bindings share the same owner events.
A custom list binding supplies a subscription and `state.failedRead` to
distinguish append from replacement after remount. Row-operation failures
remain on the item context.

Verify initial, replacement and append failures and same-query refresh.
Check hidden records and counts, retained drafts and selection, exact
retry identity, recovered focus, and the absence of private error details.
See [source failure handling](loading.md#handle-failed-source-attempts)
and [continuation content](collection-views.md#infinite-continuation-content).

### Declare user sorting

Pass `sorting: { mode: 'single' | 'multiple', keys: [...] }` to createUiListControl when the source accepts user sorting. Omission means none; a column sortBy alone cannot grant it. Initial/programmatic requests are checked before a read. Use createUiCollectionSortBinding with business field labels to reuse the built-in sort panel alongside table headers. See [source capability](collection-sorting.md) and [collection panels](collection-panels.md).

For per-view infinite-loading/completion wording and inline content, use the [shared infinity slots and message overrides](collection-views.md#infinite-continuation-content). They preserve continuation, indicators and the single elected announcement.
