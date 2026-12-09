# UiOverlayCancelReason

Cancellation reasons include the UiOverlayCloseTrigger values (including native drawer `drag`), explicit cancel, owner-disposed, view-removed, and the shared engine's compatible backdrop reason. The views report modal backdrop activation as outside. Anchor loss is a terminal error outcome because presentation is no longer possible, not a guarded dismissal. Business code may supply explicit reasons via session.cancel. Forced owner/view cleanup bypasses veto. Verify reason preservation and cleanup.

## API

### Import

```ts
import type { UiOverlayCancelReason } from '@uninterface/uninterface'
```

### Declaration

```ts
import type { UiOverlayCloseTrigger } from '@uninterface/uninterface'

export type UiOverlayCancelReason =
  | UiOverlayCloseTrigger | 'backdrop'
  | 'cancel'
  | 'owner-disposed'
  | 'view-removed'
```

## Usage

See [drawers and popovers](../../guides/drawers-and-popovers.md) for composition, ownership and evidence limits.
