# UiSearchLoadErrorContext

Required second argument for search failure handlers. `{ readonly query: string }` snapshots the query from the failed request. Retry the current query through its binding's `refresh()`.

## API

### Import

```ts
import type { UiSearchLoadErrorContext } from '@uninterface/uninterface'
```

### Declaration

```ts
export interface UiSearchLoadErrorContext {
  readonly query: string
}
```

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `query` | `string` | Read-only. Query passed to the failed provider. |
