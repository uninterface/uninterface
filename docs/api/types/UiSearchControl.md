# UiSearchControl

Search and candidate acceptance: `UiSearchControl`

## API

### Import

```ts
import type { UiSearchControl } from '@uninterface/uninterface'
```

### Declaration

```ts
import type {
  UiSearchBinding,
  UiTextSuggestionsBinding,
} from '@uninterface/uninterface'

export interface UiSearchControl<T> extends UiSearchBinding<T> {
  readonly bindings: {
    readonly select: UiSearchBinding<T>
    readonly suggestions: UiSearchBinding<T>
    textInput(options: { text(item: T): string }): UiTextSuggestionsBinding<T>
  }
  clear(): void
  dispose(): void
}
```

### Type parameters

| Type parameter | Meaning |
| --- | --- |
| `T` | Business item represented by the source result. |

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `bindings` | `{ readonly select:` [`UiSearchBinding`](UiSearchBinding.md)`<T>; readonly suggestions:` [`UiSearchBinding`](UiSearchBinding.md)`<T>; textInput(options: { text(item: T): string; }):` [`UiTextSuggestionsBinding`](UiTextSuggestionsBinding.md)`<T>; }` | Read-only. Borrow the appropriate search or text-suggestions view binding. |
| `clear` | `() => void` | Clear the query and its active result state. |
| `dispose` | `() => void` | Retire requests and release the control's effects. |

See [`UiSearchBinding`](UiSearchBinding.md) for the shared fields.

All query/result observations and operations are inherited from [`UiSearchBinding`](UiSearchBinding.md), including `query`, `results`, `status`, `error`, `onLoadError`, `setQuery`, `syncQuery`, `refresh`, `isCurrent` and `describe`. `clear` and `dispose` belong to this owner control; borrowing bindings do not expose disposal.

## Ownership and implementation

See [search session ownership](../../contracts/search.md#search-owner) for
sharing a control, borrowing its bindings and releasing it.

Query changes and candidate invalidation occur in one observable transition. A synchronous observer of the new query cannot accept an old candidate, even if the provider is still waiting to start.

## Observable verification

Dispose the control during a request and verify that its later result
cannot become actionable.

## Load failures

See [search failure subscriptions](../../guides/search.md#failures-and-retry) and [`UiSearchLoadErrorContext`](UiSearchLoadErrorContext.md).