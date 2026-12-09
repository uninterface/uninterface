# UiSearchFilterControl

Factory-created control, not a class: Own one control per filter session. It registers its stable view and exposes the shared filter contract with a typed editor. Dispose releases scheduling, validation and owned resources; later commits are unavailable. View unmount/disclosure never disposes the owner. See [createUiSearchFilterControl](../functions/createUiSearchFilterControl.md). Verify independent controls, one active borrower, retained drafts across placements and idempotent disposal.

## API

### Import

```ts
import type { UiSearchFilterControl } from '@uninterface/uninterface'
```

### Declaration

```ts
import type {
  UiCollectionFilterControl,
  UiSearchFilterBinding,
} from '@uninterface/uninterface'

export interface UiSearchFilterControl extends UiCollectionFilterControl {
  readonly binding: UiSearchFilterBinding
}
```

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `binding` | [`UiSearchFilterBinding`](UiSearchFilterBinding.md) | Read-only. Pattern-specific binding borrowed by the view. |

## Usage

See [`UiCollectionFilterControl`](UiCollectionFilterControl.md) for the shared fields. This reference covers changes to `binding` and additional fields.
