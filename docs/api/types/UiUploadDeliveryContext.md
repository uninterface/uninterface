# UiUploadDeliveryContext

A stable delivery ID for one accepted acquisition. Repeated destination delivery reuses this ID; receivers must be atomic or idempotent.

## API

### Import

```ts
import type { UiUploadDeliveryContext } from '@uninterface/uninterface'
```

### Declaration

```ts
export interface UiUploadDeliveryContext {
  readonly deliveryId: string
}
```

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `deliveryId` | `string` | Read-only. Stable identifier for delivery and its retries. |

## Ownership and implementation

See the [upload workflow guide](../../guides/files.md) and [upload-region contract](../../contracts/upload-region.md).

## Observable verification

Retry delivery after a receiver failure: deliveryId stays stable for the accepted acquisition. A later acquisition receives a distinct ID. Verify the receiver’s atomic or idempotent handling. See the [shared workflow acceptance cases](../../contracts/upload-region.md#acceptance).
