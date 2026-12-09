# UiBranchLoadErrorContext

Required second argument for Tree and entry-source failure handlers. `{ readonly parentKey?: string }` identifies the failed parent. A root failure passes an empty object. Retry a tree or entry branch through its owner's `refresh(context.parentKey)`.

## API

### Import

```ts
import type { UiBranchLoadErrorContext } from '@uninterface/uninterface'
```

### Declaration

```ts
export interface UiBranchLoadErrorContext {
  readonly parentKey?: string
}
```

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `parentKey` | `string` | Optional. Read-only. Key of the branch whose read failed. Omission identifies a root read. |
