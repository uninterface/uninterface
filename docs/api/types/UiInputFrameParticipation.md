# UiInputFrameParticipation

Runtime handle returned by useUiInputFrameParticipant.  It is scoped to one admitted component and must not be fabricated or shared as an unrestricted injection context.

## API

### Import

```ts
import type { UiInputFrameParticipation } from '@uninterface/uninterface'
```

### Declaration

```ts
import type {
  UiControlFrameBinding,
  UiControlViewBinding,
} from '@uninterface/uninterface/backend'
import type { ComputedRef } from 'vue'

export interface UiInputFrameParticipation {
  readonly binding: ComputedRef<UiControlViewBinding>
  readonly descriptionBinding: ComputedRef<UiControlViewBinding>
  readonly readonly: ComputedRef<boolean>
  readonly frame: UiControlFrameBinding
  readonly label: ComputedRef<string>
  readonly value: ComputedRef<string>
  update(value: string): Promise<void>
  setEngaged(value: boolean): void
}
```

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `binding` | `ComputedRef<``[`UiControlViewBinding`](../backend/controls.md#uicontrolviewbinding)``>` | Read-only. Reactive semantic state for the admitted participant. |
| `descriptionBinding` | `ComputedRef<``[`UiControlViewBinding`](../backend/controls.md#uicontrolviewbinding)``>` | Read-only. Reactive field ID and feedback association from the owner. |
| `readonly` | `ComputedRef<boolean>` | Read-only. Whether the owner or participant restricts editing. |
| `frame` | [`UiControlFrameBinding`](../backend/input-frames.md#control-frame-ownership) | Read-only. Owner frame binding used to delegate backend presentation. |
| `label` | `ComputedRef<string>` | Read-only. Resolved accessible name for the participant. |
| `value` | `ComputedRef<string>` | Read-only. Editor roles only; read the selected string draft. |
| `update` | `(value: string) => Promise<void>` | Request a value change from the authoritative owner. Available to editor roles. |
| `setEngaged` | `(value: boolean) => void` | Hold or release the owner interaction while this participant's popup is engaged. |

## Usage

The binding contains target identity and semantic availability/invalid/busy state. descriptionBinding retains the owner field ID/feedback independently of target invalid attribution. frame supplies backend surface delegation. label names the target. Only editor roles read value or call update; other roles throw on these operations. Updates use the existing authoritative owner and ignore unavailable, readonly, deactivated/disposed requests. setEngaged retains the owning interaction while an actual popup is engaged; closure/deactivation/disposal releases it.

Forwarding helpers accept this handle only when its declared component permits forwarding. They preserve the owner and tightened restrictions. Core manages admission/coordination; backend/extension views apply real restrictions, names, feedback and focus. Verify no unauthorized inheritance, sibling-safe updates, shared blur timing and popup cleanup.

See [shared input frames](../../guides/input-frames.md).
