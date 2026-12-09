# UiSearchFilterBinding

A factory-registered search filter binding extends [`UiCollectionFilterBinding`](UiCollectionFilterBinding.md) with its typed editor. Pass it unchanged to the host; the original session owns its getters and operations. See [filter adaptation contract](../../guides/filter-adaptations.md).

## API

### Import

```ts
import type { UiSearchFilterBinding } from '@uninterface/uninterface'
```

### Declaration

```ts
import type {
  UiCollectionFilterBinding,
  UiSearchFilterEditorBinding,
} from '@uninterface/uninterface'

export interface UiSearchFilterBinding extends UiCollectionFilterBinding {
  readonly pattern: 'search'
  readonly editor: UiSearchFilterEditorBinding
}
```

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `pattern` | `'search'` | Read-only. Selects the search editor for this filter. |
| `editor` | [`UiSearchFilterEditorBinding`](UiSearchFilterEditorBinding.md) | Read-only. Stable text field and labels for the filter view. |

## Usage

See [`UiCollectionFilterBinding`](UiCollectionFilterBinding.md) for the shared fields.
