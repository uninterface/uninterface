# UiListLoadErrorContext

`UiListLoadErrorContext<F, S>` describes one failed read. `placement` is `'initial' | 'replacement' | 'append'`, and `query` is the immutable requested [`UiListQuery`](UiListQuery.md), including its pagination request. Recover through the owner's `retry()` operation.

## API

### Import

```ts
import type { UiListLoadErrorContext } from '@uninterface/uninterface'
```

### Declaration

```ts
import type { UiListQuery } from '@uninterface/uninterface'

export interface UiListLoadErrorContext<
  F = Record<string, unknown>,
  S extends string = string,
> {
  readonly placement: 'initial' | 'replacement' | 'append'
  readonly query: UiListQuery<F, S>
}
```

### Type parameters

| Type parameter | Meaning |
| --- | --- |
| `F` | Business filter payload carried by the collection query. Defaults to `Record<string, unknown>`. |
| `S` | Source sort-key vocabulary. Constrained to `string`. Defaults to `string`. |

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `placement` | `'initial' \| 'replacement' \| 'append'` | Read-only. Identifies the kind of read that failed. |
| `query` | [`UiListQuery`](UiListQuery.md)`<F, S>` | Read-only. Query snapshot associated with the failed read. |
