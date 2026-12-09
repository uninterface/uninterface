# UiUploadRegionAction

Semantic operation names for internal participation. The selection is neither display ordering nor authorization. remove releases association, cancel aborts transfer, retry repeats transfer, retryDelivery repeats only delivery.

## API

### Import

```ts
import type { UiUploadRegionAction } from '@uninterface/uninterface'
```

### Declaration

```ts
export type UiUploadRegionAction =
  | 'cancel'
  | 'retry'
  | 'retryDelivery'
  | 'remove'
```

### Values

| Value | Meaning |
| --- | --- |
| `'cancel'` | Cancel the current attempt. |
| `'retry'` | Retry the upload transport. |
| `'retryDelivery'` | Deliver the completed upload result again. |
| `'remove'` | Remove the retained file. |

## Ownership and implementation

See the [upload workflow guide](../../guides/files.md) and [upload-region contract](../../contracts/upload-region.md).

## Observable verification

Change action participation without changing underlying permissions. Omitted or hidden optional actions cannot unlock acquisition during transfer or association. See the [shared workflow acceptance cases](../../contracts/upload-region.md#acceptance).
