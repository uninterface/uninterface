# createUiFeedbackTarget

Creates a single-current-message destination for an inline notice.

## API

### Import

```ts
import { createUiFeedbackTarget } from '@uninterface/uninterface'
```

### Declaration

```ts
import type { UiFeedbackTarget } from '@uninterface/uninterface'

export declare function createUiFeedbackTarget(): UiFeedbackTarget
```

### Returns

| Return value | Meaning |
| --- | --- |
| [`UiFeedbackTarget`](../types/UiFeedbackTarget.md) | A business-owned target with a notice binding, reset and disposal. |

This creates a virtual, single-current-message destination. Place `<UiNotice :binding="target.bindings.notice" />` where the business design needs feedback, then connect routes with createUiFeedbackRoute. No Vue setup context or provider is required to create the control. The owner disposes it when its business lifetime ends; view unmount alone does not dispose it. Core owns replacement/reset/disposal; backends render the notice's normalized content. Verify pre-mount send, view remount, target-wide reset and disposal of stale handles.

See [feedback routing](../../guides/feedback-routing.md) for complete usage, reset subscriptions and lifecycle obligations.
