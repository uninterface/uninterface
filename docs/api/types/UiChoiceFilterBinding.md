# UiChoiceFilterBinding

A factory-registered choice filter binding extends [`UiCollectionFilterBinding`](UiCollectionFilterBinding.md) with its typed editor. Pass it unchanged to the host; the original session owns its getters and operations. See [filter adaptation contract](../../guides/filter-adaptations.md).

## API

### Import

```ts
import type { UiChoiceFilterBinding } from '@uninterface/uninterface'
```

### Declaration

```ts
import type {
  UiChoiceFilterEditorBinding,
  UiCollectionFilterBinding,
} from '@uninterface/uninterface'

export interface UiChoiceFilterBinding<
  V extends string | readonly string[] = string | readonly string[],
> extends UiCollectionFilterBinding {
  readonly pattern: 'choice'
  readonly editor: UiChoiceFilterEditorBinding<V>
}
```

### Type parameters

| Type parameter | Meaning |
| --- | --- |
| `V` | Accepted criterion value. Constrained to `string \| readonly string[]`. Defaults to `string \| readonly string[]`. |

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `pattern` | `'choice'` | Read-only. Selects the choice editor for this filter. |
| `editor` | [`UiChoiceFilterEditorBinding`](UiChoiceFilterEditorBinding.md)`<V>` | Read-only. Stable choice field and candidate binding for the filter view. |

## Usage

See [`UiCollectionFilterBinding`](UiCollectionFilterBinding.md) for the shared fields.
