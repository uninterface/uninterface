# UiChoiceFilterControl

Factory-created control, not a class: Own one control per filter session. It registers its stable view and exposes the shared filter contract with a typed editor. Dispose releases scheduling, validation and owned resources; later commits are unavailable. View unmount/disclosure never disposes the owner. See [createUiChoiceFilterControl](../functions/createUiChoiceFilterControl.md). Verify independent controls, one active borrower, retained drafts across placements and idempotent disposal.

## API

### Import

```ts
import type { UiChoiceFilterControl } from '@uninterface/uninterface'
```

### Declaration

```ts
import type {
  UiChoiceFilterBinding,
  UiCollectionFilterControl,
} from '@uninterface/uninterface'

export interface UiChoiceFilterControl<
  V extends string | readonly string[] = string | readonly string[],
> extends UiCollectionFilterControl {
  readonly binding: UiChoiceFilterBinding<V>
}
```

### Type parameters

| Type parameter | Meaning |
| --- | --- |
| `V` | Accepted criterion value. Constrained to `string \| readonly string[]`. Defaults to `string \| readonly string[]`. |

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `binding` | [`UiChoiceFilterBinding`](UiChoiceFilterBinding.md)`<V>` | Read-only. Pattern-specific binding borrowed by the view. |

## Usage

See [`UiCollectionFilterControl`](UiCollectionFilterControl.md) for the shared fields. This reference covers changes to `binding` and additional fields.
