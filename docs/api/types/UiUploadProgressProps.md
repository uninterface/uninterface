# UiUploadProgressProps

Standalone progress inputs. cancel and retry default to true when available; announcement defaults to off. A business-selected external host may request polite announcements. There is no required region ancestor.

## API

### Import

```ts
import type { UiUploadProgressProps } from '@uninterface/uninterface'
```

### Declaration

```ts
import type { UiUploadProgressBinding } from '@uninterface/uninterface'

export interface UiUploadProgressProps {
  binding: UiUploadProgressBinding
  cancel?: boolean
  retry?: boolean
  announcement?: 'off' | 'polite'
}
```

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `binding` | [`UiUploadProgressBinding`](UiUploadProgressBinding.md) | Upload task state and actions observed by the view. |
| `cancel` | `boolean` | Optional. Whether to expose the bound cancel action. |
| `retry` | `boolean` | Optional. Whether to expose the bound retry action. |
| `announcement` | `'off' \| 'polite'` | Optional. Whether progress updates use a polite announcement. |

## Ownership and implementation

See the [upload workflow guide](../../guides/files.md) and [upload-region contract](../../contracts/upload-region.md).

## Observable verification

Check progress and recovery presentation against the supplied binding. See [upload acceptance](../../contracts/upload-region.md#acceptance).