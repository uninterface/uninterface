# UiMessages

The resolved built-in string pack consumed by core views. Each member below is a string. Resource definitions may use strings or message functions; this interface describes the resulting localized strings, including templates expanded by their consuming controls or views.

## API

### Import

```ts
import type { UiMessages } from '@uninterface/uninterface/i18n'
```

### Declaration

```ts
export interface UiMessages {
  ok: string
  floatingMove: string
  floatingPosition: string
  filterSearch: string
  filterApply: string
  filterClear: string
  filterMinimum: string
  filterMaximum: string
  filterRangeInvalid: string
  listValueChanged: string
  listValueIdentity: string
  listValueInvalid: string
  listItemFailed: string
  listNotLoaded: string
  listLoading: string
  listRefreshing: string
  listAppending: string
  emptyMessage: string
  emptyNoMatch: string
  emptyError: string
  listEmpty: string
  listFailed: string
  listAppendFailed: string
  listRetainedFailed: string
  listStale: string
  listLoaded: string
  listComplete: string
  listLoadMore: string
  listSelectItem: string
  listSelectPage: string
  collectionActions: string
  collectionSummary: string
  collectionFilters: string
  collectionSort: string
  collectionAddFilter: string
  collectionRemoveFilter: string
  collectionAddSort: string
  collectionSortBy: string
  collectionNoSort: string
  collectionSortField: string
  collectionSortDirection: string
  collectionSortActions: string
  collectionSortPriority: string
  collectionSortPosition: string
  collectionSortReorderHint: string
  collectionSortEarlier: string
  collectionSortLater: string
  collectionRemoveSort: string
  collectionSortAscending: string
  collectionSortDescending: string
  collectionReset: string
  collectionQuery: string
  listSortAscending: string
  listSortDescending: string
  listSortAction: string
  tableFilterColumn: string
  tableFilterActive: string
  tableResizeColumn: string
  tableSizeConstraint: string
  pageFirst: string
  pagePrevious: string
  pageNext: string
  pageLast: string
  pageSize: string
  pageSizeOption: string
  pageJump: string
  pageJumpInvalid: string
  pageNumber: string
  numberEmpty: string
  numberInvalid: string
  numberPrecision: string
  numberRange: string
  numberNegative: string
  numberMinimum: string
  numberMaximum: string
  decreaseNumber: string
  increaseNumber: string
  rangeMode: string
  rangeBounded: string
  rangeStartOnly: string
  rangeEndOnly: string
  rangeUnrestricted: string
  rangeNextDay: string
  temporalDuration: string
  temporalDate: string
  temporalTime: string
  temporalDateTime: string
  temporalPrecision: string
  temporalGap: string
  temporalOverlap: string
  temporalStart: string
  temporalEnd: string
  temporalBoundary: string
  temporalUnrestricted: string
  temporalDateOrder: string
  temporalOrder: string
  temporalUnavailable: string
  temporalInvalid: string
  pickDate: string
  pickTime: string
  pickDateTime: string
  rangeStart: string
  rangeDateEnd: string
  rangeEnd: string
  openBoundary: string
  uploadPending: string
  uploadFailed: string
  uploadDeliveryFailed: string
  retryDelivery: string
  chooseFile: string
  clearFile: string
  singleFile: string
  fileRejected: string
  cancel: string
  cancelUpload: string
  removeFile: string
  suggestions: string
  location: string
  showPassword: string
  hidePassword: string
  clearSelection: string
  notifications: string
  close: string
  selectionUnavailable: string
  entriesNotLoaded: string
  entriesLoading: string
  entriesUpdating: string
  entriesEmpty: string
  suggestionsEmpty: string
  entriesFailed: string
  retry: string
  loadingIndicator: string
  loading: string
  required: string
}
```

### Fields

#### Floating controls

| Field | Type | Meaning |
| --- | --- | --- |
| `floatingMove` | `string` | Move: Alt + arrow keys, right-click or hold to choose a position |
| `floatingPosition` | `string` | Position along edge |

#### Collection filters

| Field | Type | Meaning |
| --- | --- | --- |
| `filterSearch` | `string` | Search |
| `filterApply` | `string` | Apply filter |
| `filterClear` | `string` | Clear filter |
| `filterMinimum` | `string` | Minimum |
| `filterMaximum` | `string` | Maximum |
| `filterRangeInvalid` | `string` | The minimum must not exceed the maximum. |

#### Collection presentation

| Field | Type | Meaning |
| --- | --- | --- |
| `collectionFilters` | `string` | Filters |
| `collectionSort` | `string` | Sorting |
| `collectionAddFilter` | `string` | Add filter |
| `collectionRemoveFilter` | `string` | Remove filter |
| `collectionAddSort` | `string` | Add sort |
| `collectionSortBy` | `string` | Sort by |
| `collectionNoSort` | `string` | No sort |
| `collectionSortField` | `string` | Sort field {level} |
| `collectionSortDirection` | `string` | Sort direction {level} |
| `collectionSortActions` | `string` | Sort actions {level} |
| `collectionSortPosition` | `string` | {label}, priority {position} of {count} |
| `collectionSortReorderHint` | `string` | Drag to reorder, or focus and press Alt+Shift+Left/Right. Escape cancels dragging. |
| `collectionSortPriority` | `string` | Sort priority |
| `collectionSortEarlier` | `string` | Move earlier |
| `collectionSortLater` | `string` | Move later |
| `collectionRemoveSort` | `string` | Remove sort |
| `collectionSortAscending` | `string` | ascending |
| `collectionSortDescending` | `string` | descending |
| `collectionReset` | `string` | Reset search, filters and sorting |
| `collectionQuery` | `string` | Filters and sorting |
| `collectionActions` | `string` | Actions |

#### Editable collection values

| Field | Type | Meaning |
| --- | --- | --- |
| `listValueChanged` | `string` | The collection changed. Try again. |
| `listValueIdentity` | `string` | Item identity changed. |
| `listValueInvalid` | `string` | Correct the invalid items. |

#### List state and selection

| Field | Type | Meaning |
| --- | --- | --- |
| `listItemFailed` | `string` | The item action failed. Try the action again. |
| `listNotLoaded` | `string` | Items not loaded. |
| `listLoading` | `string` | Loading items… |
| `listRefreshing` | `string` | Refreshing items… |
| `listAppending` | `string` | Loading more items… |
| `listEmpty` | `string` | No items. |
| `listAppendFailed` | `string` | More items could not be loaded. |
| `listFailed` | `string` | Items could not be loaded. |
| `listRetainedFailed` | `string` | Items could not be loaded. Previous results are retained and may not match the requested filters or page. |
| `listStale` | `string` | Results need refreshing. |
| `listLoaded` | `string` | {count} items loaded. |
| `listComplete` | `string` | All items loaded. |
| `listLoadMore` | `string` | Load more |
| `listSelectItem` | `string` | Select item {position} |
| `listSelectPage` | `string` | Select current items |
| `listSortAscending` | `string` | Ascending, priority {position} |
| `listSortDescending` | `string` | Descending, priority {position} |
| `listSortAction` | `string` | Change sorting |

The shared empty-state presentation uses `emptyMessage`, `emptyNoMatch` and `emptyError`. Existing applications can still reference `listEmpty`, `listFailed` and `listRetainedFailed` in their own status content.

#### Table interaction

| Field | Type | Meaning |
| --- | --- | --- |
| `tableFilterColumn` | `string` | Filter {column} |
| `tableFilterActive` | `string` | Filter {column} (active) |
| `tableResizeColumn` | `string` | Resize {column} |
| `tableSizeConstraint` | `string` | Deprecated. [`UiTable`](../components/UiTable.md) no longer uses this key. |

#### Pagination

| Field | Type | Meaning |
| --- | --- | --- |
| `pageFirst` | `string` | First |
| `pagePrevious` | `string` | Previous |
| `pageNext` | `string` | Next |
| `pageLast` | `string` | Last |
| `pageSize` | `string` | Items per page |
| `pageSizeOption` | `string` | {count} / page |
| `pageJump` | `string` | Go to page |
| `pageJumpInvalid` | `string` | Enter a positive whole page number within the available pages. |
| `pageNumber` | `string` | Page {page} |

#### Numeric editing

| Field | Type | Meaning |
| --- | --- | --- |
| `numberEmpty` | `string` | Enter a number. |
| `numberInvalid` | `string` | Enter a valid, complete number. |
| `numberPrecision` | `string` | The number has too many decimal places. |
| `numberRange` | `string` | The number cannot be represented at this precision. |
| `numberNegative` | `string` | Enter zero or a positive number. |
| `numberMinimum` | `string` | The number is below the minimum. |
| `numberMaximum` | `string` | The number is above the maximum. |
| `decreaseNumber` | `string` | Decrease value |
| `increaseNumber` | `string` | Increase value |

#### Dates, times and ranges

| Field | Type | Meaning |
| --- | --- | --- |
| `temporalDate` | `string` | Enter a valid, complete calendar date. |
| `temporalTime` | `string` | Enter a valid, complete time. |
| `temporalDateTime` | `string` | Enter a valid, complete date and time. |
| `temporalPrecision` | `string` | The supplied time exceeds the configured precision. |
| `temporalGap` | `string` | This local datetime does not exist in the configured timezone. |
| `temporalOverlap` | `string` | This local datetime is ambiguous in the configured timezone. |
| `temporalStart` | `string` | A start boundary is required. |
| `temporalEnd` | `string` | An end boundary is required. |
| `temporalBoundary` | `string` | Complete the boundary or explicitly open it. |
| `temporalUnrestricted` | `string` | An unrestricted interval is not allowed. |
| `temporalDateOrder` | `string` | End date must be on or after start date. |
| `temporalOrder` | `string` | End must follow start; the end is exclusive. |
| `temporalUnavailable` | `string` | This value or interval is unavailable. |
| `temporalInvalid` | `string` | Invalid temporal value or timezone configuration. |
| `pickDate` | `string` | Choose date |
| `pickTime` | `string` | Choose time |
| `pickDateTime` | `string` | Choose date and time |
| `rangeStart` | `string` | Start |
| `rangeDateEnd` | `string` | End (inclusive) |
| `rangeEnd` | `string` | End (exclusive) |
| `rangeMode` | `string` | Range boundaries |
| `rangeBounded` | `string` | Both boundaries |
| `rangeStartOnly` | `string` | Start only |
| `rangeEndOnly` | `string` | End only |
| `rangeUnrestricted` | `string` | Unrestricted |
| `rangeNextDay` | `string` | Next day |
| `temporalDuration` | `string` | A time interval must be greater than zero and at most 24 hours. |
| `openBoundary` | `string` | Unbounded |

#### Files and transfers

| Field | Type | Meaning |
| --- | --- | --- |
| `uploadPending` | `string` | Uploading |
| `uploadFailed` | `string` | Upload failed |
| `uploadDeliveryFailed` | `string` | Could not add file. |
| `retryDelivery` | `string` | Retry delivery |
| `chooseFile` | `string` | Choose file |
| `clearFile` | `string` | Clear file |
| `singleFile` | `string` | Choose exactly one file. |
| `fileRejected` | `string` | File could not be selected. |
| `cancelUpload` | `string` | Cancel upload |
| `removeFile` | `string` | Remove file |

#### Common pack

| Field | Type | Meaning |
| --- | --- | --- |
| `ok` | `string` | OK |
| `emptyMessage` | `string` | No items. |
| `emptyNoMatch` | `string` | No matching items. |
| `emptyError` | `string` | Items could not be loaded. |
| `cancel` | `string` | Cancel |
| `clearSelection` | `string` | Clear selection |
| `close` | `string` | Close |
| `retry` | `string` | Retry |
| `loadingIndicator` | `string` | Loading… |
| `loading` | `string` | In progress |
| `required` | `string` | Required |

#### Entries, password visibility and feedback

| Field | Type | Meaning |
| --- | --- | --- |
| `suggestions` | `string` | Suggestions |
| `location` | `string` | Location |
| `showPassword` | `string` | Show password |
| `hidePassword` | `string` | Hide password |
| `notifications` | `string` | Notifications |
| `selectionUnavailable` | `string` | Not in current choices |
| `entriesNotLoaded` | `string` | Entries not loaded. |
| `entriesLoading` | `string` | Loading entries… |
| `entriesUpdating` | `string` | Updating suggestions… |
| `entriesEmpty` | `string` | No entries available. |
| `suggestionsEmpty` | `string` | No matches. |
| `entriesFailed` | `string` | Entries could not be loaded. |

| Field | Type | Meaning |
| --- | --- | --- |
| `collectionSummary` | `string` | Accessible label for a collection summary. |

## Usage

Register replacements in application setup, for example:

```ts
createUiApplication(App, {
  i18n: { overrides: { uninterface: { en: { loading: 'Working…' } } } },
})
```

The tables list the English resource text. Braces such as `{count}`, `{page}`, `{column}` and `{level}` identify message parameters, not literal wording for a completed announcement. See [localization](../../guides/localization-and-icons.md) and [uiEnglishMessages](../constants/uiEnglishMessages.md) for resource ownership and defaults. Built-in packs cover English, Simplified Chinese, Traditional Chinese and Arabic. Native toolkit wording comes from the selected backend's synchronized native pack; overriding a core fallback does not replace native resources.

`uninterface.common` contains `ok` (“OK”), `cancel`, `close`, `retry`, `required`, `loadingIndicator`, `loading`, `emptyMessage`, `emptyNoMatch`, `emptyError`, and `clearSelection`. The remaining keys load with their [core feature packs](../../guides/localization-and-icons.md#built-in-message-packs).

## Ownership and observable verification

`emptyMessage` supplies UiEmpty and built-in successful-empty collection presentation. `listEmpty` is also a member of the pack; overriding it alone does not change those views. Initial, replacement and append read errors use `listFailed`, `listRetainedFailed` and `listAppendFailed` respectively, keeping private source errors out of automatic presentation. `entriesLoading` is fallback wording for manually presented select loading; a native picker may retain its own localized loading wording.

Application labels, literal validation issues, pagination statistics and whole-form result wording remain application-owned. UiForm has no built-in success/failure/activity catalogue. Use a [`UiMessageDescriptor`](UiMessageDescriptor.md) for validation feedback that must follow language changes without revalidation.

Implementations render resolved text safely and preserve naming, feedback associations and announcement semantics. Verify a language switch while feedback, a collection status and an open overlay are visible: text updates without resetting drafts, selections or control lifetime. Test parameterized messages with actual counts/positions, and verify native wording through the selected backend's integration.
