# renderUiInputFrameOutside

Establishes an explicit outside scope for content owned by a cooperating popup or similar composition.

## API

### Import

```ts
import { renderUiInputFrameOutside } from '@uninterface/uninterface'
```

### Declaration

```ts
import type { UiInputFrameParticipation } from '@uninterface/uninterface'
import type { VNode } from 'vue'

export declare function renderUiInputFrameOutside(
  children: readonly VNode[],
  participation: UiInputFrameParticipation,
): VNode
```

### Parameters

| Parameter | Type | Meaning |
| --- | --- | --- |
| `children` | `readonly VNode[]` | VNodes to render outside automatic field and frame participation. |
| `participation` | [`UiInputFrameParticipation`](../types/UiInputFrameParticipation.md) | Admitted forwarding handle for the owning component. |

### Returns

| Return value | Meaning |
| --- | --- |
| `VNode` | A renderless VNode that isolates the supplied content from automatic field and frame scope. |

Requires an admitted forwarding handle. Returns a renderless boundary that clears automatic field, frame-admission and delegated-surface access for its content. It does not discover/admit these children into the parent frame. Editors there establish their own UiField. An independent frame inside that field owns a separate interaction.

The popup participant retains its own engagement handle and must report opening/closure, dismissal and focus return. Outside content can invoke explicit guarded owner operations supplied by its custom component. Physical teleportation alone does not isolate scope; this helper does. It adds no validation owner or persistence policy.

## Observable verification

Verify popup editors update only their independent fields, parent engagement is retained while appropriate, and closing/unmounting releases engagement without stale callbacks. Native popup mechanics and rendering remain backend/extension responsibilities.

See [shared input frames](../../guides/input-frames.md) for supported compositions and complete examples.
