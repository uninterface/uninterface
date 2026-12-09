# UiLoadErrorHandler

`UiLoadErrorHandler<C> = (error: Error, context: C) => void`. Sources publish current failures after recording their state and releasing the request lock. Error instances and subclasses pass through. Thrown values are wrapped in an Error with the original value as `cause`. See [source failure handling](../../guides/loading.md#handle-failed-source-attempts).

## API

### Import

```ts
import type { UiLoadErrorHandler } from '@uninterface/uninterface'
```

### Declaration

```ts
export type UiLoadErrorHandler<C> = (error: Error, context: C) => void
```

### Type parameters

| Type parameter | Meaning |
| --- | --- |
| `C` | Source-specific context associated with a failed read. |

### Parameters

| Parameter | Type | Meaning |
| --- | --- | --- |
| `error` | `Error` | Error from the current failed load attempt. |
| `context` | `C` | Source-specific details for the failed request. |

### Returns

| Return value | Meaning |
| --- | --- |
| `void` | The handler reports the failure through its side effects. |
