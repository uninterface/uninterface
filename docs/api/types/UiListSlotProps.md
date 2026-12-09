# UiListSlotProps

This is the selected shared payload for list-item and table-cell content: the original business record and its [keyed interaction context](UiListItemContext.md). It contains no separate accessor-derived `value`, vendor row/store or writable membership array.

## API

### Import

```ts
import type { UiListSlotProps } from '@uninterface/uninterface'
```

### Declaration

```ts
import type { UiListItemContext } from '@uninterface/uninterface'

export interface UiListSlotProps<T> {
  readonly item: T
  readonly context: UiListItemContext<T>
}
```

### Type parameters

| Type parameter | Meaning |
| --- | --- |
| `T` | Business record represented by the collection. |

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `item` | `T` | Read-only. Business record for this slot occurrence. |
| `context` | [`UiListItemContext`](UiListItemContext.md)`<T>` | Read-only. Current row context, state and interactions. |

## Usage

The type is available for reusable content components and implemented list/table views. Business content may combine several record fields or present independent actions. Selection, activation and removal remain distinct. A column's sort/filter association does not dictate what its cell displays.

Implementations must preserve concrete item typing and keyed child identity. Verify incorrect record-property access is rejected and reordering columns preserves mounted editor drafts. See the [view proposal](../../contracts/list-api.md).
