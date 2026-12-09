# UiBreadcrumbLoadErrorContext

Required second argument for asynchronous breadcrumb resolution failures. `{ readonly locationKey: string }` identifies the application-confirmed location being resolved. Retry through the owning navigation binding.

## API

### Import

```ts
import type { UiBreadcrumbLoadErrorContext } from '@uninterface/uninterface'
```

### Declaration

```ts
export interface UiBreadcrumbLoadErrorContext {
  readonly locationKey: string
}
```

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `locationKey` | `string` | Read-only. Location whose breadcrumb metadata could not be loaded. |
