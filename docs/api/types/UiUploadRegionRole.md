# UiUploadRegionRole

Derived destination role: retained for a field, service for a receiver. Presentation defaults follow this role; authors do not synchronize a second role prop.

## API

### Import

```ts
import type { UiUploadRegionRole } from '@uninterface/uninterface'
```

### Declaration

```ts
export type UiUploadRegionRole = 'retained' | 'service'
```

### Values

| Value | Meaning |
| --- | --- |
| `'retained'` | Deliver the file to a field that owns the retained value. |
| `'service'` | Deliver the completed descriptor to an application receiver. |

## Ownership and implementation

See the [upload workflow guide](../../guides/files.md) and [upload-region contract](../../contracts/upload-region.md).

## Observable verification

Verify retained destinations keep the accepted result in their field, while service destinations hand off without taking collection membership ownership. See the [shared workflow acceptance cases](../../contracts/upload-region.md#acceptance).
