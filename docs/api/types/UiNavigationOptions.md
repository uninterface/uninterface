# UiNavigationOptions

Navigation destinations and bindings: `UiNavigationOptions`

## API

### Import

```ts
import type { UiNavigationOptions } from '@uninterface/uninterface'
```

### Declaration

```ts
import type { UiNavigationLocation } from '@uninterface/uninterface'
import type { MaybeRefOrGetter } from 'vue'

import type { UiLifetimeParticipation, UiNavigationControl } from '@uninterface/uninterface'

export type UiNavigationOptions = UiLifetimeParticipation<UiNavigationControl> & {
  current: MaybeRefOrGetter<string | undefined>
  navigate?: (location: UiNavigationLocation, event: MouseEvent) => void
}
```

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `current` | `MaybeRefOrGetter<string \| undefined>` | Reactive confirmed destination key owned by the application. |
| `navigate` | `(location:` [`UiNavigationLocation`](UiNavigationLocation.md)`, event: MouseEvent) => void` | Optional. Application handles confirmation and commits current separately. |
| `lifetime` | [`UiLifetimeBinding`](UiLifetimeBinding.md) | Read-only. Optional binding for automatic disposal. |
| `lifetimePolicy` | [`UiLifetimeParticipation`](UiLifetimeParticipation.md) policy | Read-only. Optional custom callbacks. Requires a binding. |

## Ownership and implementation

Keep `current` tied to the application's confirmed key. Apply routing and guards
in `navigate`. See the [example with a location source](../../guides/navigation-and-tooltips.md).

## Observable verification

Decline a navigation request and verify `current` stays unchanged. For an
accepted request, verify the bindings update when the application commits it.
