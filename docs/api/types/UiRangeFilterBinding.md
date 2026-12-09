# UiRangeFilterBinding

A factory-registered range filter binding extends [`UiCollectionFilterBinding`](UiCollectionFilterBinding.md) with its typed editor. Pass it unchanged to the host; the original session owns its getters and operations. See [filter adaptation contract](../../guides/filter-adaptations.md).

## API

### Import

```ts
import type { UiRangeFilterBinding } from '@uninterface/uninterface'
```

### Declaration

```ts
import type {
  UiCollectionFilterBinding,
  UiRangeFilterEditorBinding,
} from '@uninterface/uninterface'

export interface UiRangeFilterBinding<T> extends UiCollectionFilterBinding {
  readonly pattern: 'range'
  readonly editor: UiRangeFilterEditorBinding<T>
}
```

### Type parameters

| Type parameter | Meaning |
| --- | --- |
| `T` | Business value of each range boundary. |

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `pattern` | `'range'` | Read-only. Selects the range editor for this filter. |
| `editor` | [`UiRangeFilterEditorBinding`](UiRangeFilterEditorBinding.md)`<T>` | Read-only. Stable range field and boundary labels for the filter view. |

## Usage

See [`UiCollectionFilterBinding`](UiCollectionFilterBinding.md) for the shared fields.
