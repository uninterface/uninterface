# UiNavigationLocation

Navigation destinations and bindings: `UiNavigationLocation`

## API

### Import

```ts
import type { UiNavigationLocation } from '@uninterface/uninterface'
```

### Declaration

```ts
import type { UiTextSource } from '@uninterface/uninterface'

export interface UiNavigationLocation {
  key: string
  label: UiTextSource
  href: string
  parent?: string
  disabled?: boolean
}
```

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `key` | `string` | Unique stable identity of the location. |
| `label` | [`UiTextSource`](UiTextSource.md) | Localizable name used in displayed navigation. |
| `href` | `string` | Native destination for the location. |
| `parent` | `string` | Optional. Parent location key, when the location belongs to a hierarchy. |
| `disabled` | `boolean` | Optional. Whether navigation to this location is disabled. |

## Ownership and implementation

Supply unique keys and existing, acyclic parent relationships. See the
[locations example](../../guides/navigation-and-tooltips.md) for a three-level path.

## Observable verification

Check that the parent relationships produce the intended path from the root
to the confirmed destination.

The label follows [reactive text-source rules](../../guides/text-sources.md) while identity stays stable.