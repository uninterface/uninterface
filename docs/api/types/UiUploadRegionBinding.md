# UiUploadRegionBinding

Producer-independent region target. Supplies workflow phase, descriptor, role, optional progress, guarded named actions and atomic acceptance. Core combines local restrictions; backend receives resolved render data, never the producer controller. Custom producers must maintain revision/ownership and single-file guards.

## API

### Import

```ts
import type { UiUploadRegionBinding } from '@uninterface/uninterface'
```

### Declaration

```ts
import type {
  UiButtonBinding,
  UiFileDescriptor,
  UiUploadAcquisitionGuard,
  UiUploadIssue,
  UiUploadOutcome,
  UiUploadProgressBinding,
  UiUploadRegionAction,
  UiUploadRegionPhase,
  UiUploadRegionRole,
} from '@uninterface/uninterface'

export interface UiUploadRegionBinding {
  readonly target: 'upload-region'
  readonly phase: UiUploadRegionPhase
  readonly role: UiUploadRegionRole
  readonly file: UiFileDescriptor | null
  readonly progress: UiUploadProgressBinding | null
  readonly actions: Readonly<
    Partial<Record<UiUploadRegionAction, UiButtonBinding>>
  >
  readonly revision: number
  readonly canAcquire: boolean
  readonly busy: boolean
  readonly occupied: boolean
  readonly fileName: string | null
  readonly issue: UiUploadIssue | null
  acquire(
    files: readonly File[],
    guard: UiUploadAcquisitionGuard,
  ): Promise<UiUploadOutcome<unknown>>
}
```

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `target` | `'upload-region'` | Read-only. Identifies the upload-region contract. |
| `phase` | [`UiUploadRegionPhase`](UiUploadRegionPhase.md) | Read-only. Current acquisition, upload or delivery phase. |
| `role` | [`UiUploadRegionRole`](UiUploadRegionRole.md) | Read-only. Identifies the region's workflow mode. |
| `file` | [`UiFileDescriptor`](UiFileDescriptor.md) `\| null` | Read-only. Retained descriptor available for presentation, if any. |
| `progress` | [`UiUploadProgressBinding`](UiUploadProgressBinding.md) `\| null` | Read-only. Binding for current upload progress, if available. |
| `actions` | `Readonly<Partial<Record<`[`UiUploadRegionAction`](UiUploadRegionAction.md)`,` [`UiButtonBinding`](UiButtonBinding.md)`>>>` | Read-only. Action bindings keyed by the available region actions. |
| `revision` | `number` | Read-only. Revision used to guard asynchronous acquisitions. |
| `canAcquire` | `boolean` | Read-only. Whether the region can accept a new file. |
| `busy` | `boolean` | Read-only. Whether a workflow operation is active. |
| `occupied` | `boolean` | Read-only. Whether the region is presenting an acquired value. |
| `fileName` | `string \| null` | Read-only. File name available for the region to display. |
| `issue` | [`UiUploadIssue`](UiUploadIssue.md) `\| null` | Read-only. Current safe workflow feedback. |
| `acquire` | `(files: readonly File[], guard:` [`UiUploadAcquisitionGuard`](UiUploadAcquisitionGuard.md)`) => Promise<`[`UiUploadOutcome`](UiUploadOutcome.md)`<unknown>>` | Deliver selected files with a view-lifetime and revision guard. |

## Ownership and implementation

See the [upload workflow guide](../../guides/files.md) and [upload-region contract](../../contracts/upload-region.md). Controls own operations and business destinations; views own neither. Bindings remain stable reactive projections rather than copied snapshots. Phase selects the state presentation; availability getters remain authoritative for operations. Custom producers must keep phase, busy, occupied and permissions consistent. Local presentation cannot grant an operation forbidden by its owner.

## Observable verification

Verify selection, availability, acquisition locks and recovery through the same owner. See [upload acceptance](../../contracts/upload-region.md#acceptance).