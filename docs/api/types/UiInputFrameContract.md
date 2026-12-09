# UiInputFrameContract

Static component metadata used for discovery. construct with defineUiInputFrameContract.

## API

### Import

```ts
import type { UiInputFrameContract } from '@uninterface/uninterface'
```

### Declaration

```ts
export interface UiInputFrameContract {
  readonly protocol: 'uninterface.input-frame'
  readonly version: 1
  readonly role: 'editor' | 'action' | 'content' | 'composition'
  readonly forwards: boolean
}
```

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `protocol` | `'uninterface.input-frame'` | Read-only. Identifies the shared input-frame contract. |
| `version` | `1` | Read-only. Version of the participant contract. |
| `role` | `'editor' \| 'action' \| 'content' \| 'composition'` | Read-only. Participant's role in the frame. |
| `forwards` | `boolean` | Read-only. Whether the participant permits forwarding to nested participants. |

## Usage

Editors own a focus target and consume a value/projection. Actions retain activation semantics. Content supplies passive presentation. Compositions coordinate internal content without acquiring an editor value. Forwarding is a separate permission, not automatic descendant inheritance. The contract must be fulfilled by the component implementation; metadata cannot certify arbitrary callbacks. Core discovers/version-checks declarations, while extensions/backends implement their native responsibilities. Verify admission errors and explicit forwarding.

See [shared input frames](../../guides/input-frames.md).
