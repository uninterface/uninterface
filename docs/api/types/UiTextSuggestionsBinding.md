# UiTextSuggestionsBinding

Search and candidate acceptance: `UiTextSuggestionsBinding`

## API

### Import

```ts
import type { UiTextSuggestionsBinding } from '@uninterface/uninterface'
```

### Declaration

```ts
import type { UiSearchBinding } from '@uninterface/uninterface'

export interface UiTextSuggestionsBinding<T = unknown>
  extends UiSearchBinding<T> {
  text(item: T): string
}
```

### Type parameters

| Type parameter | Meaning |
| --- | --- |
| `T` | Business item represented by the source result. Defaults to `unknown`. |

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `text` | `(item: T) => string` | Convert a provider result into the text inserted when chosen. |

See [`UiSearchBinding`](UiSearchBinding.md) for the shared fields.

Inherits all observations and operations from [`UiSearchBinding`](UiSearchBinding.md). `text(item)` adds the insertion-text projection; it neither changes result identity/labels nor owns the search control's lifetime.

The factory's text-input binding omits candidates whose projected text already equals the current query. The comparison uses exact text equality. If this leaves no suggestions, the popup closes. A genuinely empty response displays the localized no-matches message.

## Ownership and implementation

See the [text-input example](../../contracts/search.md#built-in-targets)
for projecting completion text and synchronizing programmatic edits.

## Observable verification

Use a result whose insertion text differs from its key and label. Check that
acceptance inserts the projected text without starting another search.

## Load failures

See [search failure subscriptions](../../guides/search.md#failures-and-retry) and [`UiSearchLoadErrorContext`](UiSearchLoadErrorContext.md).