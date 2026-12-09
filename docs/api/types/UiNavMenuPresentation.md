# UiNavMenuPresentation

Selects the arrangement of a navigation menu and its branches.

## API

### Import

```ts
import type { UiNavMenuPresentation } from '@uninterface/uninterface'
```

### Declaration

```ts
export type UiNavMenuPresentation =
  | 'horizontal'
  | 'vertical-tree'
  | 'vertical-popup'
  | 'icon-popup'
```

### Values

The default is `horizontal`. In `icon-popup` mode, a root destination without an icon
uses the `menu-item` artwork. The application chooses when to switch presentations.

| Value | Meaning |
| --- | --- |
| `'horizontal'` | Present entries across the menu bar. |
| `'vertical-tree'` | Present expanded branches inline. |
| `'vertical-popup'` | Present branches in separate popup surfaces. |
| `'icon-popup'` | Present a compact icon menu with popup branches. |

## Ownership and verification

Switch presentation while retaining current destination and the documented expansion behavior. See [navigation ownership and acceptance](../../guides/navigation-menus.md).