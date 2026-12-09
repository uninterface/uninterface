# UiUploadAcquisitionGuard

View admission guard: capture revision before opening a chooser and supply a live available getter for local restrictions. The producer rechecks after validation. A stale chooser remains stale even if locks later clear.

## API

### Import

```ts
import type { UiUploadAcquisitionGuard } from '@uninterface/uninterface'
```

### Declaration

```ts
export interface UiUploadAcquisitionGuard {
  readonly revision: number
  readonly available: () => boolean
}
```

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `revision` | `number` | Read-only. Region revision observed when the acquisition started. |
| `available` | `() => boolean` | Read-only. Recheck whether the originating view can still deliver its selection. |

## Ownership and implementation

See the [upload workflow guide](../../guides/files.md) and [upload-region contract](../../contracts/upload-region.md).

## Observable verification

Open a chooser, change the acquisition revision or local availability, then return its result. The stale result remains rejected even if availability is restored. Recheck restrictions after asynchronous validation. See the [shared workflow acceptance cases](../../contracts/upload-region.md#acceptance).
