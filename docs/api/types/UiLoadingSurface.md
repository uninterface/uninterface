# UiLoadingSurface

Backend-neutral rendering boundary for UiLoadingRegion, supplied by the owner of a specialized visual surface.

## API

### Import

```ts
import type { UiLoadingSurface } from '@uninterface/uninterface'
```

### Declaration

```ts
import type { Ref } from 'vue'

export interface UiLoadingSurface {
  readonly overlayHost: Readonly<Ref<HTMLElement | null | undefined>>
  readonly interactionTarget: Readonly<Ref<HTMLElement | null | undefined>>
  readonly statusTarget: Readonly<Ref<HTMLElement | null | undefined>>
}
```

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `overlayHost` | `Readonly<Ref<HTMLElement \| null \| undefined>>` | Read-only. Element that contains the loading overlay. |
| `interactionTarget` | `Readonly<Ref<HTMLElement \| null \| undefined>>` | Read-only. Element whose interactions the loading treatment can restrict. |
| `statusTarget` | `Readonly<Ref<HTMLElement \| null \| undefined>>` | Read-only. Element that carries loading status for assistive technologies. |

## Usage

`overlayHost` accepts the mask child and establishes its viewport and shape. `interactionTarget` identifies content to block; it may be the same element as the host. `statusTarget` receives aria-busy and provides temporary focus parking when needed. All targets share a document; undefined/null supports mounting and replacement. Use ordinary block elements with measurable allocation, not a table/tbody or display:contents host. The status target must remain focusable outside inert ancestors. For custom nonrectangular clipping, supply a dedicated clipped overlay host. The owner manages any independently teleported content belonging to its operation.

This is a typed handle, not a factory-created control, geometry snapshot, CSS-class map or toolkit instance. [`UiCard`](../components/UiCard.md)/[`UiTable`](../components/UiTable.md)/[`UiList`](../components/UiList.md)/[`UiCollectionView`](../components/UiCollectionView.md) construct their handles internally; business consumers do not reconstruct them. See [loading guidance](../../guides/loading.md).

Verify reactive target replacement releases old busy/inert state, same-document validation, viewport coverage and cleanup. Concrete markup, clip boundaries and native indicator integration belong to the rendering owner/backend.
