# UiUploadDestination

Exactly one business destination: a retained descriptor field, or a synchronous service receiver returning undefined. The field owns the value; a receiver owns collection insertion. Async receivers and mixed owners are unsupported.

## API

### Import

```ts
import type { UiUploadDestination } from '@uninterface/uninterface'
```

### Declaration

```ts
import type {
  UiFieldControl,
  UiFileDescriptor,
  UiUploadDeliveryContext,
} from '@uninterface/uninterface'

export type UiUploadDestination<H, M = unknown> =
  | {
      field: UiFieldControl<UiFileDescriptor<H, M> | null>
      receive?: never
    }
  | {
      field?: never
      receive: (
        file: UiFileDescriptor<H, M>,
        context: UiUploadDeliveryContext,
      ) => undefined
    }
```

### Type parameters

| Type parameter | Meaning |
| --- | --- |
| `H` | Retained file handle returned by upload. |
| `M` | Application metadata attached to the uploaded file. Defaults to `unknown`. |

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `field` | [`UiFieldControl`](UiFieldControl.md)`<`[`UiFileDescriptor`](UiFileDescriptor.md)`<H, M> \| null,` [`UiFileDescriptor`](UiFileDescriptor.md)`<H, M> \| null>` | Required for the retained-field variant. Accepts the uploaded descriptor as the field value. |
| `receive` | `(file:` [`UiFileDescriptor`](UiFileDescriptor.md)`<H, M>, context:` [`UiUploadDeliveryContext`](UiUploadDeliveryContext.md)`) => undefined` | Required for the service variant. Deliver the descriptor synchronously and return `undefined`. |

### Variants

| Variant | Meaning |
| --- | --- |
| Retained field | Supply `field` to let its owner retain the completed descriptor. |
| Service receiver | Supply `receive` to deliver the completed descriptor to a synchronous application service. |

## Ownership and implementation

See the [upload workflow guide](../../guides/files.md) and [upload-region contract](../../contracts/upload-region.md).

## Observable verification

Verify retained destinations keep the acquired file and service destinations commit only successful results. See [upload acceptance](../../contracts/upload-region.md#acceptance).