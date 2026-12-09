# UiRangeFilterDraft

`UiRangeFilterDraft` is `{ minimum: string; maximum: string }`, the coordinated raw input for UiRangeFilterEditorBinding.field. Both texts are validated together into UiFilterRange<T>; accepted values are formatted through the bound codec. Use field.set or supported input projections, not independent baseline mutation. Invalid drafts remain available without query writes. Verify partial edits, clear/discard, normalization and stale-validation guards.

## API

### Import

```ts
import type { UiRangeFilterDraft } from '@uninterface/uninterface'
```

### Declaration

```ts
export interface UiRangeFilterDraft {
  minimum: string
  maximum: string
}
```

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `minimum` | `string` | Editable text of the lower boundary. |
| `maximum` | `string` | Editable text of the upper boundary. |

## Usage

See [built-in filters](../../guides/filter-patterns.md) and [filter adaptations](../../guides/filter-adaptations.md) for supported examples, ownership and observable checks.
