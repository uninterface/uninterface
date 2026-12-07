# UiNavigationMenuControl

Exported from `@uninterface/uninterface`. The entry-control overload of createUiNavigationControl returns this factory-created object. It adds bindings.navMenu to the existing cached link and breadcrumb bindings. dispose stops observations and invalidates requests/resolutions, disabling stale menu/link bindings; it does not dispose the entry control or driver.

## API

```ts
export interface UiNavigationMenuControl extends UiNavigationControl {
  onLoadError(handler: UiLoadErrorHandler<UiBreadcrumbLoadErrorContext>): () => void
  readonly bindings: UiNavigationControl['bindings'] & {
    readonly navMenu: UiNavMenuBinding
    readonly breadcrumbs: UiBreadcrumbsBinding & {
      readonly error: Error | null
      onLoadError(handler: UiLoadErrorHandler<UiBreadcrumbLoadErrorContext>): () => void
    }
  }
}
```

## Ownership and verification

See the [navigation menu guide](../../guides/navigation-menus.md) for ownership, examples and acceptance checks. Verify shared current state, refused requests, lazy resolution and disposal independently of view mounting. Backends own native presentation and keyboard/focus behavior. A replacement driver request takes ownership before the previous signal is aborted. If an abort listener navigates again, the retired request cannot dispatch.

When the driver confirms a different location, the menu exposes that key immediately. The path and breadcrumbs remain empty while its metadata resolves. Ready metadata and errors belong to the current confirmed location and entry source. A label that changes location during evaluation cannot publish or return metadata for the preceding location.

## Load failures

Use `onLoadError(handler)` on the control or its breadcrumb binding to observe current location metadata failures. Both subscriptions return an unsubscribe function. Use the [menu binding](UiNavMenuBinding.md#load-failures) for entry-source failures. [UiBreadcrumbLoadErrorContext](UiBreadcrumbLoadErrorContext.md)
