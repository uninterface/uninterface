# UiNavigationControl

Navigation destinations and bindings: `UiNavigationControl` is exported from `@uninterface/uninterface`.

## API

```ts
export interface UiNavigationControl {
  readonly bindings: {
    link(key: string): UiLinkBinding
    readonly breadcrumbs: UiBreadcrumbsBinding
  }
  onLoadError?(handler: UiLoadErrorHandler<UiBreadcrumbLoadErrorContext>): () => void
  dispose(): void
}
```

## Ownership and implementation

Application navigation remains the owner of the current location. A request may be declined or confirmed asynchronously; only the application commits current. Link bindings expose ordinary navigation without intercepting modified clicks. Hierarchies require unique keys and acyclic parent relationships.

See the [navigation destinations and bindings guide](../../guides/navigation-and-tooltips.md) for usage and supported examples. Backends consume resolved view bindings rather than importing a particular business controller.

## Observable verification

Verify ordinary activation requests navigation without committing current, modified clicks remain native, and the breadcrumb path ends at the current location.

## Load failures

Async navigation exposes `onLoadError(handler)` and returns an unsubscribe function. Static locations and manual trails have no remote metadata requests. [UiBreadcrumbLoadErrorContext](UiBreadcrumbLoadErrorContext.md)
