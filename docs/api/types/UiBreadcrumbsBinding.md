# UiBreadcrumbsBinding

Navigation destinations and bindings: `UiBreadcrumbsBinding`

## API

### Import

```ts
import type { UiBreadcrumbsBinding } from '@uninterface/uninterface'
```

### Declaration

```ts
import type {
  UiBreadcrumbItem,
  UiBreadcrumbLoadErrorContext,
  UiLoadErrorHandler,
  UiNavigationStatus,
} from '@uninterface/uninterface'

export interface UiBreadcrumbsBinding {
  readonly items: readonly UiBreadcrumbItem[]
  readonly status?: UiNavigationStatus
  readonly error?: Error | null
  onLoadError?(
    handler: UiLoadErrorHandler<UiBreadcrumbLoadErrorContext>,
  ): () => void
  retry?(): Promise<void>
}
```

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `items` | `readonly` [`UiBreadcrumbItem`](UiBreadcrumbItem.md)`[]` | Read-only. Ordered path from the root toward the confirmed current location. |
| `status` | [`UiNavigationStatus`](UiNavigationStatus.md) | Optional. Read-only. Current metadata read state, when published by the producer. |
| `error` | `Error \| null` | Optional. Read-only. Latest metadata load failure, or `null` when clear. |
| `onLoadError` | `(handler:` [`UiLoadErrorHandler`](UiLoadErrorHandler.md)`<`[`UiBreadcrumbLoadErrorContext`](UiBreadcrumbLoadErrorContext.md)`>) => () => void` | Optional. Subscribe to failed load attempts. The returned function unsubscribes. |
| `retry` | `() => Promise<void>` | Optional. Request another read of the current path. |

## Ownership and implementation

The binding projects the confirmed path from its owner. See
[breadcrumb metadata resolution](../../guides/navigation-menus.md#lazy-paths-and-breadcrumbs)
for loading, retry and stale trails.

## Observable verification

Change the confirmed location and check that the trail ends at the new location.
With the async navigation controller, verify that the old trail clears while
the new one loads.

## Load failures

Asynchronous producers expose the current metadata failure as `error` and provide `onLoadError(handler)` to report failed attempts. The subscription returns an unsubscribe function. Static locations and manual trails have no remote metadata requests. [`UiBreadcrumbLoadErrorContext`](UiBreadcrumbLoadErrorContext.md)
