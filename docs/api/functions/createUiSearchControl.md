# createUiSearchControl

Search and candidate acceptance: `createUiSearchControl`

## API

### Import

```ts
import { createUiSearchControl } from '@uninterface/uninterface'
```

### Declaration

```ts
import type { UiSearchControl, UiSearchOptions } from '@uninterface/uninterface'

export declare function createUiSearchControl<T>(
  provider: (request: {
    query: string
    signal: AbortSignal
  }) => readonly T[] | Promise<readonly T[]>,
  options: UiSearchOptions<T>,
): UiSearchControl<T>
```

### Type parameters

| Type parameter | Meaning |
| --- | --- |
| `T` | Business type of each candidate returned by the provider. |

### Parameters

| Parameter | Type | Meaning |
| --- | --- | --- |
| `provider` | `(request: { query: string; signal: AbortSignal; }) => readonly T[] \| Promise<readonly T[]>` | Receives the query and abort signal. Returns candidate records immediately or asynchronously. |
| `options` | [`UiSearchOptions`](../types/UiSearchOptions.md)`<T>` | Required candidate identity and presentation mapping plus optional behavior settings. |

### Returns

| Return value | Meaning |
| --- | --- |
| [`UiSearchControl`](../types/UiSearchControl.md)`<T>` | A search session with its candidate binding and disposal. The business owner controls its lifetime. |

## Ownership and implementation

Create one control per independent query session and dispose it at the
owner's cleanup boundary. See the [search owner contract](../../contracts/search.md#search-owner)
for provider cancellation and query lifetime, and the
[search guide](../../guides/search.md) for a working composition with a field.

## Observable verification

Resolve two provider requests out of order and confirm that only the newer
query's candidates remain actionable. [Search acceptance scenarios](../../contracts/search.md#observable-acceptance)
