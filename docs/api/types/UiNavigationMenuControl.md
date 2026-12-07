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

See the [navigation menu guide](../../guides/navigation-menus.md) for ownership, examples and acceptance checks. Verify shared current state, refused requests, lazy resolution and disposal independently of view mounting. Backends own native presentation and keyboard/focus behavior.

## Load failures

Use `onLoadError(handler)` on the control or its breadcrumb binding to observe current location metadata failures. Both subscriptions return an unsubscribe function. Use the [menu binding](UiNavMenuBinding.md#load-failures) for entry-source failures. [UiBreadcrumbLoadErrorContext](UiBreadcrumbLoadErrorContext.md)
