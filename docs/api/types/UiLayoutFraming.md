# UiLayoutFraming

Readonly interface describing presentation of layout allocations.

## API

### Import

```ts
import type { UiLayoutFraming } from '@uninterface/uninterface'
```

### Declaration

```ts
export interface UiLayoutFraming {
  readonly separators?: 'none' | 'visible'
  readonly regions?: Readonly<
    Record<
      string,
      {
        readonly elevation?: 'flat' | 'raised'
      }
    >
  >
}
```

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `separators` | `'none' \| 'visible'` | Optional. Read-only. Separator policy for adjacent layout allocations. |
| `regions` | `Readonly<Record<string, { readonly elevation?: 'flat' \| 'raised'; }>>` | Optional. Read-only. Region frame treatments by allocation name. |

## Usage

Pass to [uiLayoutFraming](../strategies/uiLayoutFraming.md). Defaults are no separators and flat surfaces. Region names are logical allocation identities; the initial UiRegionLayout consumer supports start/main/end. This open name map does not imply support by other layouts. Backend owns colors, line dimensions and shadows. Raised treatment applies only at shared edges facing lower neighbours, in either arrangement direction; it is not header-specific. Main can have two raised edges, end a raised footer edge. No whole-perimeter shadow, outer border, content insets, resizing or stacking order is implied. See [layout framing](../../guides/layout-framing.md) for examples and observable verification.
