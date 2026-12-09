# UiUploadRegionProps

Region inputs. progress defaults to upload support; preview defaults to retained role; actions defaults to supported actions. False suppresses the activity indicator/preview without changing occupancy; transfer feedback and selected recovery actions remain. extent defaults to regular. boundary defaults to input, which uses the normal input-frame appearance. Use dotted for an explicit dotted perimeter. No content slots or competing file model.

## API

### Import

```ts
import type { UiUploadRegionProps } from '@uninterface/uninterface'
```

### Declaration

```ts
import type {
  UiUploadRegionAction,
  UiUploadRegionBinding,
} from '@uninterface/uninterface'

export interface UiUploadRegionProps {
  binding: UiUploadRegionBinding
  accept?: string
  capture?: 'user' | 'environment'
  disabled?: boolean
  readonly?: boolean
  extent?: 'compact' | 'regular' | 'large' | 'fill'
  boundary?: 'input' | 'dotted'
  progress?: boolean
  preview?: boolean
  previewAlt?: string
  actions?: readonly UiUploadRegionAction[]
}
```

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `binding` | [`UiUploadRegionBinding`](UiUploadRegionBinding.md) | Region state and operations supplied by the workflow owner. |
| `accept` | `string` | Optional. File-type hint forwarded to file acquisition. |
| `capture` | `'user' \| 'environment'` | Optional camera-facing hint for a native file picker. |
| `disabled` | `boolean` | Optional. Additional view restriction on interaction. |
| `readonly` | `boolean` | Optional. Additional view restriction on changes. |
| `extent` | `'compact' \| 'regular' \| 'large' \| 'fill'` | Optional. Choose the region's presentation size. |
| `boundary` | `'input' \| 'dotted'` | Optional. Choose the visual boundary treatment. |
| `progress` | `boolean` | Optional. Whether to present upload progress. |
| `preview` | `boolean` | Optional. Whether to present an available file preview. |
| `previewAlt` | `string` | Optional. Accessible description of the preview image. |
| `actions` | `readonly` [`UiUploadRegionAction`](UiUploadRegionAction.md)`[]` | Optional. Select which bound actions the view displays. |

## Ownership and implementation

See the [upload workflow guide](../../guides/files.md) and [upload-region contract](../../contracts/upload-region.md).

## Observable verification

Verify hidden progress and preview preserve occupancy and acquisition locks. See [upload acceptance](../../contracts/upload-region.md#acceptance).