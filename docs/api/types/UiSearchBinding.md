# UiSearchBinding

Search and candidate acceptance: `UiSearchBinding`

## API

### Import

```ts
import type { UiSearchBinding } from '@uninterface/uninterface'
```

### Declaration

```ts
import type {
  UiLoadErrorHandler,
  UiSearchLoadErrorContext,
  UiSearchResult,
} from '@uninterface/uninterface'

export interface UiSearchBinding<T = unknown> {
  readonly query: string
  readonly results: readonly UiSearchResult<T>[]
  readonly hasMatches?: boolean
  readonly status:
    | 'idle'
    | 'waiting'
    | 'loading'
    | 'ready'
    | 'error'
    | 'disposed'
  readonly error: Error | null
  onLoadError(handler: UiLoadErrorHandler<UiSearchLoadErrorContext>): () => void
  setQuery(query: string): void
  syncQuery(query: string): void
  refresh(): Promise<void>
  isCurrent(result: UiSearchResult<T>): boolean
  describe(key: string): string | undefined
}
```

### Type parameters

| Type parameter | Meaning |
| --- | --- |
| `T` | Business item represented by the source result. Defaults to `unknown`. |

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `query` | `string` | Read-only. Text associated with the current search. |
| `results` | `readonly` [`UiSearchResult`](UiSearchResult.md)`<T>[]` | Read-only. Current eligible result projections. |
| `hasMatches` | `boolean` | Optional. Read-only. Whether the provider found matches before filtering candidates for the editor. |
| `status` | `'idle' \| 'waiting' \| 'loading' \| 'ready' \| 'error' \| 'disposed'` | Read-only. Current query and request phase. |
| `error` | `Error \| null` | Read-only. Current provider failure, when present. |
| `onLoadError` | `(handler:` [`UiLoadErrorHandler`](UiLoadErrorHandler.md)`<`[`UiSearchLoadErrorContext`](UiSearchLoadErrorContext.md)`>) => () => void` | Subscribe to failed provider requests and return an unsubscribe function. |
| `setQuery` | `(query: string) => void` | Schedule a search for the supplied query under the current debounce policy. |
| `syncQuery` | `(query: string) => void` | Synchronize programmatic/accepted text without issuing a search. |
| `refresh` | `() => Promise<void>` | Search again for the current query. |
| `isCurrent` | `(result:` [`UiSearchResult`](UiSearchResult.md)`<T>) => boolean` | Check that a result still belongs to the active search. |
| `describe` | `(key: string) => string \| undefined` | Return retained display text for a key, when it is known. |

## Ownership and implementation

Consume this binding through its public fields and methods. See the
[built-in target contract](../../contracts/search.md#built-in-targets) for
producer independence and candidate eligibility.

`hasMatches` reports source matches before any filtering for the editor. When the binding is ready, suggestions use it to distinguish a genuinely empty result from matches that require no suggestion. A binding that omits it uses its `results` as the source of truth for the empty state.

## Observable verification

Check that the previous candidates lose eligibility at query intent, before
the new provider request starts. Verify that `syncQuery` changes the text
without requesting candidates.

## Load failures

See [search failure subscriptions](../../guides/search.md#failures-and-retry) and [`UiSearchLoadErrorContext`](UiSearchLoadErrorContext.md).