# createUiNavigationControl

Coordinates navigation requests and bindings around an application-owned current location.

## API

### Import

```ts
import { createUiNavigationControl } from '@uninterface/uninterface'
```

### Declaration

```ts
import type {
  UiEntryControl,
  UiNavigationControl,
  UiNavigationLocation,
  UiNavigationMenuControl,
  UiNavigationMenuOptions,
  UiNavigationOptions,
} from '@uninterface/uninterface'
import type { MaybeRefOrGetter } from 'vue'

export declare function createUiNavigationControl(
  control: UiEntryControl,
  options: UiNavigationMenuOptions,
): UiNavigationMenuControl
export declare function createUiNavigationControl(
  locations: MaybeRefOrGetter<readonly UiNavigationLocation[]>,
  options: UiNavigationOptions,
): UiNavigationControl
```

### Parameters

| Parameter | Type | Meaning |
| --- | --- | --- |
| `control` | [`UiEntryControl`](../types/UiEntryControl.md) | Entry control borrowed by the menu overload. |
| `options` | [`UiNavigationMenuOptions`](../types/UiNavigationMenuOptions.md)<br>[`UiNavigationOptions`](../types/UiNavigationOptions.md) | Menu navigation options for an entry control, or navigation options for a locations source. |
| `locations` | `MaybeRefOrGetter<readonly` [`UiNavigationLocation`](../types/UiNavigationLocation.md)`[]>` | Locations supplied as an array, ref or getter for destination-based navigation. |

### Returns

| Return value | Meaning |
| --- | --- |
| [`UiNavigationMenuControl`](../types/UiNavigationMenuControl.md) | Menu, breadcrumb and link projections for an entry control. |
| [`UiNavigationControl`](../types/UiNavigationControl.md) | Destination navigation, current location and link bindings for a location source. |

## Ownership and implementation

Choose a locations source to project links and breadcrumbs, or supply an
entry control to coordinate menu views too. See the [locations example](../../guides/navigation-and-tooltips.md)
and the [entry-control example](../../guides/navigation-menus.md).

## Observable verification

Check that a declined request leaves the confirmed location unchanged and that
the link and breadcrumb bindings reflect the next confirmed location.
[Navigation acceptance scenarios](../../guides/navigation-menus.md#observable-acceptance)

The entry-control overload coordinates menu, breadcrumb and link projections through a driver. It borrows the entry control; dispose invalidates its own work only. See the [navigation menu guide](../../guides/navigation-menus.md) for lazy paths, custom breadcrumbs and the optional router adapter.
