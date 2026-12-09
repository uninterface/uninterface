# UiNavigationCrumb

Identifies a breadcrumb and its optional navigation destination.

## API

### Import

```ts
import type { UiNavigationCrumb } from '@uninterface/uninterface'
```

### Declaration

```ts
import type { UiTextSource } from '@uninterface/uninterface'

export interface UiNavigationCrumb {
  key: string
  label: UiTextSource
  destination?: string
}
```

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `key` | `string` | Stable identity for the breadcrumb. |
| `label` | [`UiTextSource`](UiTextSource.md) | Localizable name of the location. |
| `destination` | `string` | Optional destination key used for a linked breadcrumb. |

Key identifies a crumb, label supplies text, and destination optionally supplies an actual navigation key. Intermediate crumbs without destination are text. The final crumb is always current text; it must describe the confirmed location, not a requested location.

## Ownership and verification

Verify confirmed breadcrumbs and stable keys during lazy path resolution. See [navigation ownership and acceptance](../../guides/navigation-menus.md).

The label follows [reactive text-source rules](../../guides/text-sources.md) while identity stays stable.