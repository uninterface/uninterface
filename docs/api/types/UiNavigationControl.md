# UiNavigationControl

Navigation destinations and bindings: `UiNavigationControl`

## API

### Import

```ts
import type { UiNavigationControl } from '@uninterface/uninterface'
```

### Declaration

```ts
import type {
  UiBreadcrumbLoadErrorContext,
  UiBreadcrumbsBinding,
  UiLinkBinding,
  UiLoadErrorHandler,
} from '@uninterface/uninterface'

export interface UiNavigationControl {
  readonly bindings: {
    link(key: string): UiLinkBinding
    readonly breadcrumbs: UiBreadcrumbsBinding
  }
  onLoadError?(
    handler: UiLoadErrorHandler<UiBreadcrumbLoadErrorContext>,
  ): () => void
  dispose(): void
}
```

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `bindings` | `{ link(key: string):` [`UiLinkBinding`](UiLinkBinding.md)`; readonly breadcrumbs:` [`UiBreadcrumbsBinding`](UiBreadcrumbsBinding.md)`; }` | Read-only. View bindings derived from the application driver. |
| `onLoadError` | `(handler:` [`UiLoadErrorHandler`](UiLoadErrorHandler.md)`<`[`UiBreadcrumbLoadErrorContext`](UiBreadcrumbLoadErrorContext.md)`>) => () => void` | Optional. Subscribe to failed navigation metadata reads and return an unsubscribe function. |
| `dispose` | `() => void` | End control-owned work and release its resources. |

## Ownership and implementation

The control derives view bindings from application navigation. See
[shared location ownership](../../guides/navigation-menus.md) for the roles of
the controller, the application and each mounted view.

## Observable verification

Check that changing the confirmed location updates both link current state and
the breadcrumb path. Verify that disposal disables the control's link bindings.

## Load failures

Async navigation exposes `onLoadError(handler)` and returns an unsubscribe function. Static locations and manual trails have no remote metadata requests. [`UiBreadcrumbLoadErrorContext`](UiBreadcrumbLoadErrorContext.md)
