# UiNavigationMenuOptions

Configures the application navigation driver and its optional path and breadcrumb resolvers.

## API

### Import

```ts
import type { UiNavigationMenuOptions } from '@uninterface/uninterface'
```

### Declaration

```ts
import type {
  UiNavigationCrumb,
  UiNavigationDriver,
} from '@uninterface/uninterface'

import type { UiLifetimeParticipation, UiNavigationMenuControl } from '@uninterface/uninterface'

export type UiNavigationMenuOptions = UiLifetimeParticipation<UiNavigationMenuControl> & {
  driver: UiNavigationDriver
  resolvePath?(
    key: string,
    context: {
      signal: AbortSignal
    },
  ): readonly string[] | undefined | Promise<readonly string[] | undefined>
  resolveBreadcrumbs?(
    key: string,
    context: {
      signal: AbortSignal
    },
  ): readonly UiNavigationCrumb[] | Promise<readonly UiNavigationCrumb[]>
}
```

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `driver` | [`UiNavigationDriver`](UiNavigationDriver.md) | Application-owned current location and navigation operations. |
| `resolvePath` | `((key: string, context: { signal: AbortSignal; }) => readonly string[] \| undefined \| Promise<readonly string[] \| undefined>) \| undefined` | Optional. Resolve the ordered path needed to reveal the active location. |
| `resolveBreadcrumbs` | `(key: string, context: { signal: AbortSignal; }) => readonly` [`UiNavigationCrumb`](UiNavigationCrumb.md)`[] \| Promise<readonly` [`UiNavigationCrumb`](UiNavigationCrumb.md)`[]>` | Optional. Resolve breadcrumb metadata for the requested current location. |
| `lifetime` | [`UiLifetimeBinding`](UiLifetimeBinding.md) | Read-only. Optional binding for automatic disposal. |
| `lifetimePolicy` | [`UiLifetimeParticipation`](UiLifetimeParticipation.md) policy | Read-only. Optional custom callbacks. Requires a binding. |

Driver supplies observation and requests. resolvePath supplies submenu keys followed by the destination; groups are transparent. Use it for unloaded deep links. resolveBreadcrumbs optionally supplies a different location trail. Resolver signals invalidate stale work without cancelling entry loads shared with other consumers.

## Ownership and verification

Check the configured source and initial navigation against the owning driver. See [navigation ownership and acceptance](../../guides/navigation-menus.md).
