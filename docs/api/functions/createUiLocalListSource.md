# createUiLocalListSource

Adapts a complete, application-owned collection to a list source.

## API

### Import

```ts
import { createUiLocalListSource } from '@uninterface/uninterface'
```

### Declaration

```ts
import type { UiListQuery, UiListResult } from '@uninterface/uninterface'

export declare function createUiLocalListSource<
  T,
  F = Record<string, unknown>,
  S extends string = string,
>(options: {
  items: () => readonly T[]
  matches?: (item: T, filters: Readonly<F>) => boolean
  compare?: Partial<Record<S, (left: T, right: T) => number>>
}): (query: UiListQuery<F, S>) => UiListResult<T>
```

### Type parameters

| Type parameter | Meaning |
| --- | --- |
| `T` | Business item type. |
| `F` | Filter data shape. Defaults to `Record<string, unknown>`. |
| `S` | Allowed sort key type. Defaults to `string`. |

### Parameters

| Parameter | Type | Meaning |
| --- | --- | --- |
| `options` | `{ items: () => readonly T[]; matches?: (item: T, filters: Readonly<F>) => boolean; compare?: Partial<Record<S, (left: T, right: T) => number>>; }` | Getter for the complete collection and optional matching and comparison callbacks. |

### Returns

| Return value | Meaning |
| --- | --- |
| `(query:` [`UiListQuery`](../types/UiListQuery.md)`<F, S>) =>` [`UiListResult`](../types/UiListResult.md)`<T>` | A source function that reads, filters, sorts and optionally pages the collection when called. |

`items` reads the complete collection. Supply `matches` for nonempty filters and a `compare`
function for each supported sort key. See [`UiListQuery`](../types/UiListQuery.md) and
[`UiListResult`](../types/UiListResult.md) for the query and response.

Each invocation reads `items()`, applies matching, stable ordered sorting, then optional numbered pagination exactly once. It copies membership and preserves item references; it never mutates the model. Equal comparison results preserve the original order. Comparators must return finite numbers. Nonempty filters without `matches`, undeclared sort keys and cursor pagination throw; the owning list control captures these as source failures.

Without pagination the result is complete. Numbered results include matching total and accepted size/number; a requested page beyond the new last page is clamped, with page 1 used for an empty result and total zero. `complete` is true when the whole matching collection fits that page.

## Usage

Pass the returned function as the `source` of a [list control](createUiListControl.md). The
business owner supplies predicates and comparisons and explicitly refreshes after model changes.
For a remote page, local processing can only cover the contents of that page.

## Observable verification

Verify one predicate pass per read, stable ties, unchanged object identity and correct accepted
metadata after removing the last page. Views display the accepted result directly. See
[list sources](../../guides/lists.md#translate-the-query-once).
