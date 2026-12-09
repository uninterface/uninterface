# UiRangeFilterControl

Factory-created control, not a class: Own one control per filter session. It registers its stable view and exposes the shared filter contract with a typed editor. Dispose releases scheduling, validation and owned resources; later commits are unavailable. View unmount/disclosure never disposes the owner. See [createUiRangeFilterControl](../functions/createUiRangeFilterControl.md). Verify independent controls, one active borrower, retained drafts across placements and idempotent disposal.

## API

### Import

```ts
import type { UiRangeFilterControl } from '@uninterface/uninterface'
```

### Declaration

```ts
import type {
  UiCollectionFilterControl,
  UiRangeFilterBinding,
} from '@uninterface/uninterface'

export interface UiRangeFilterControl<T> extends UiCollectionFilterControl {
  readonly binding: UiRangeFilterBinding<T>
}
```

### Type parameters

| Type parameter | Meaning |
| --- | --- |
| `T` | Business value of each range boundary. |

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `binding` | [`UiRangeFilterBinding`](UiRangeFilterBinding.md)`<T>` | Read-only. Pattern-specific binding borrowed by the view. |

## Usage

See [`UiCollectionFilterControl`](UiCollectionFilterControl.md) for the shared fields. This reference covers changes to `binding` and additional fields.
