# UiBreadcrumbItem

Navigation destinations and bindings: `UiBreadcrumbItem`

## API

### Import

```ts
import type { UiBreadcrumbItem } from '@uninterface/uninterface'
```

### Declaration

```ts
import type { UiLinkBinding } from '@uninterface/uninterface'

export interface UiBreadcrumbItem {
  readonly key: string
  readonly label: string
  readonly binding?: UiLinkBinding
}
```

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `key` | `string` | Read-only. Stable key for this occurrence in the path. |
| `label` | `string` | Read-only. Resolved text displayed for the location. |
| `binding` | [`UiLinkBinding`](UiLinkBinding.md) | Read-only. Optional link interaction. Omit for a text-only crumb. |

## Ownership and implementation

See [breadcrumb construction](../../guides/navigation-menus.md#lazy-paths-and-breadcrumbs)
for text-only ancestors, navigable ancestors and the final current item.

## Observable verification

Check that an ancestor without a destination renders as text and that the
final item exposes current-page semantics.
