# UiNavigationMenuControl

The entry-control overload of createUiNavigationControl returns this factory-created object. It adds bindings.navMenu to the existing cached link and breadcrumb bindings. dispose stops observations and invalidates requests/resolutions, disabling stale menu/link bindings; it does not dispose the entry control or driver.

## API

### Import

```ts
import type { UiNavigationMenuControl } from '@uninterface/uninterface'
```

### Declaration

```ts
import type {
  UiBreadcrumbLoadErrorContext,
  UiBreadcrumbsBinding,
  UiLoadErrorHandler,
  UiNavigationControl,
  UiNavMenuBinding,
} from '@uninterface/uninterface'

export interface UiNavigationMenuControl extends UiNavigationControl {
  onLoadError(
    handler: UiLoadErrorHandler<UiBreadcrumbLoadErrorContext>,
  ): () => void
  readonly bindings: UiNavigationControl['bindings'] & {
    readonly navMenu: UiNavMenuBinding
    readonly breadcrumbs: UiBreadcrumbsBinding & {
      readonly error: Error | null
      onLoadError(
        handler: UiLoadErrorHandler<UiBreadcrumbLoadErrorContext>,
      ): () => void
    }
  }
}
```

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `onLoadError` | `(handler:` [`UiLoadErrorHandler`](UiLoadErrorHandler.md)`<`[`UiBreadcrumbLoadErrorContext`](UiBreadcrumbLoadErrorContext.md)`>) => () => void` | Subscribe to failed navigation metadata reads and return an unsubscribe function. |
| `bindings` | [`UiNavigationControl`](UiNavigationControl.md)`['bindings'] & { readonly navMenu:` [`UiNavMenuBinding`](UiNavMenuBinding.md)`; readonly breadcrumbs:` [`UiBreadcrumbsBinding`](UiBreadcrumbsBinding.md) `& { readonly error: Error \| null; onLoadError(handler:` [`UiLoadErrorHandler`](UiLoadErrorHandler.md)`<`[`UiBreadcrumbLoadErrorContext`](UiBreadcrumbLoadErrorContext.md)`>): () => void; }; }` | Read-only. View bindings derived from the application driver. |
| `dispose` | `() => void` | End control-owned work and release its resources. |

## Ownership and verification

See the [navigation menu guide](../../guides/navigation-menus.md) for ownership, examples and acceptance checks. Verify shared current state, refused requests, lazy resolution and disposal independently of view mounting. Backends own native presentation and keyboard/focus behavior. A replacement driver request takes ownership before the previous signal is aborted. If an abort listener navigates again, the retired request cannot dispatch.

When the driver confirms a different location, the menu exposes that key immediately. The path and breadcrumbs remain empty while its metadata resolves. Ready metadata and errors belong to the current confirmed location and entry source. A label that changes location during evaluation cannot publish or return metadata for the preceding location.

## Load failures

Use `onLoadError(handler)` on the control or its breadcrumb binding to observe current location metadata failures. Both subscriptions return an unsubscribe function. Use the [menu binding](UiNavMenuBinding.md#load-failures) for entry-source failures. [`UiBreadcrumbLoadErrorContext`](UiBreadcrumbLoadErrorContext.md)
