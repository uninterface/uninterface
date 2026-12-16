# UiSearchOptions

Search and candidate acceptance: `UiSearchOptions`

## API

### Import

```ts
import type { UiSearchOptions } from '@uninterface/uninterface'
```

### Declaration

```ts
import type { UiSearchResult, UiSearchControl, UiLifetimeParticipation } from '@uninterface/uninterface'

export type UiSearchOptions<T> = UiLifetimeParticipation<UiSearchControl<NoInfer<T>>> & {
  key(item: T): string
  label(item: T): string
  disabled?(item: T): boolean
  matchRanges?(item: T): UiSearchResult<T>['matchRanges']
  debounceMs?: number
  minLength?: number
}
```

### Type parameters

| Type parameter | Meaning |
| --- | --- |
| `T` | Business item represented by the source result. |

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `key` | `(item: T) => string` | Extract stable identity from a provider result. |
| `label` | `(item: T) => string` | Extract display text from a provider result. |
| `disabled` | `(item: T) => boolean` | Optional. Decide whether a provider result is ineligible for selection. |
| `matchRanges` | `(item: T) =>` [`UiSearchResult`](UiSearchResult.md)`<T>["matchRanges"]` | Optional match spans into the result label. |
| `debounceMs` | `number` | Optional. Delay before scheduling provider work. |
| `minLength` | `number` | Optional. Minimum query length for provider requests. |
| `lifetime` | [`UiLifetimeBinding`](UiLifetimeBinding.md) | Read-only. Optional activity owner for automatic disposal. |
| `lifetimePolicy` | [`UiLifetimeParticipation`](UiLifetimeParticipation.md) policy | Read-only. Optional custom callbacks. Requires a binding. |

## Ownership and implementation

See the [search owner contract](../../contracts/search.md#search-owner)
for how the provider and options work together.

`matchRanges` projects optional `[start, end)` UTF-16 offsets into the resolved label. Use offsets from the matching logic or remote result. The provider owns filtering, case sensitivity, ranking, and ordering.

## Observable verification

Verify that the provider controls result order, and that configured disabled
items remain ineligible for selection.
