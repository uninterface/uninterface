# UiInputFrameParticipantOptions

Setup-time integration callbacks for an admitted component.

## API

### Import

```ts
import type { UiInputFrameParticipantOptions } from '@uninterface/uninterface'
```

### Declaration

```ts
import type { UiInputProjection } from '@uninterface/uninterface'
import type { UiFocusHandle } from '@uninterface/uninterface/backend'

export interface UiInputFrameParticipantOptions {
  projection?: () => UiInputProjection | undefined
  disabled?: () => boolean
  readonly?: () => boolean
  focus?: UiFocusHandle['focus']
}
```

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `projection` | `() =>` [`UiInputProjection`](UiInputProjection.md) `\| undefined` | Optional. Identity and label for a projected part of the composed editor. |
| `disabled` | `() => boolean` | Optional. Whether this participant is locally disabled. |
| `readonly` | `() => boolean` | Optional. Whether this participant is locally read-only. |
| `focus` | [`UiFocusHandle`](../backend/controls.md#uifocushandle)['focus']` | Optional. Register a focus operation for the admitted participant. |

## Usage

Omitting projection selects the whole string draft for an editor. A structured draft needs a named string projection. Local restrictions can only tighten the inherited frame/field restrictions. The editor focus callback reports actual native success/availability and must not activate actions. Composition/action/content roles do not consume editor values. Target/owner changes require a keyed remount, while labels and restrictions remain reactive. Core coordinates lifetime and guards; the extension/backend provides actual target mechanics. Verify unavailable/hidden targets, live restrictions, projection-owner errors and cleanup.

See [shared input frames](../../guides/input-frames.md).
