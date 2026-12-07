# UiBreadcrumbs

Hierarchical location trail. Import from `@uninterface/uninterface` in an application initialized by createUiApplication.

## API

Use `binding?: UiBreadcrumbsBinding` or direct UiBreadcrumb declarations. Optional `aria-label` names the navigation landmark; the default is localized Location. The final item is the current location and is non-navigable. Default slot accepts only UiBreadcrumb declarations, fragments and whitespace.

```vue
<UiBreadcrumbs><UiBreadcrumb href="/">Home</UiBreadcrumb><UiBreadcrumb>Record</UiBreadcrumb></UiBreadcrumbs>
```

## Ownership and implementation

Core resolves manual or bound hierarchy. Backends own the landmark, ordered trail, link/text targets and decorative separators. Native breadcrumb themes determine link, hover and current-location presentation. Core passes label content and guarded navigation attributes; it does not insert generic UiLink views into native items. This component has no routing or selected-value state.

Bound links follow [UiLink activation rules](UiLink.md#ownership-and-implementation).
For an available preceding item, regular and one-time capture handlers can
cancel the binding request with `preventDefault()`.

See the [hierarchical location trail guide](../../guides/navigation-and-tooltips.md) for setup and composition.

## Observable verification

Verify the final item has aria-current=page, preceding links retain their destinations, duplicate keys fail, and binding/manual ownership cannot be mixed.

Entry-based navigation bindings support text-only intermediate crumbs and loading, missing and error status. The application can call `binding.retry()` when the binding supplies it. A nonfinal key-only destination renders an operable button. The final crumb represents the current location, and an unresolved location displays only information valid for that location. See [navigation menus](../../guides/navigation-menus.md#lazy-paths-and-breadcrumbs).

## Stacking

`zOrder?: UiZOrder` requests outward stacking. See [dynamic stacking](../../guides/dynamic-z-order.md) for identity, scope, lifetime, backend rendering obligations and overlap checks.

## Props

`zOrder`, `binding`, `ariaLabel`.

## Slots

`default`.

## Events

- `load-error` `(error: Error, context: UiBreadcrumbLoadErrorContext)` reports current failed resolution from the attached asynchronous navigation binding. `context.locationKey` identifies the requested location. Manual breadcrumbs have no source events. [Navigation recovery](../../guides/navigation-menus.md#lazy-paths-and-breadcrumbs)

## Native listeners

Native root listeners address the navigation landmark. Put step-specific listeners on manual UiBreadcrumb declarations. Use the navigation binding for path state.

## Strategies

None.
