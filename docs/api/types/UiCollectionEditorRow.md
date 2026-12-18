# UiCollectionEditorRow

`UiCollectionEditorRow<T, E extends UiListValueEditor<T>>`  and returned by collectionEditor.row(key).

## API

### Import

```ts
import type { UiCollectionEditorRow } from '@uninterface/uninterface'
```

### Declaration

```ts
import type {
  UiButtonBinding,
  UiListKey,
  UiListValueEditor,
} from '@uninterface/uninterface'

export interface UiCollectionEditorRow<T, E extends UiListValueEditor<T>> {
  readonly key: UiListKey
  readonly item: T | undefined
  readonly editor: E | undefined
  readonly bindings: {
    readonly removeButton: UiButtonBinding
  }
}
```

### Type parameters

| Type parameter | Meaning |
| --- | --- |
| `T` | Business record represented by the collection. |
| `E` | Editor or editor binding used by the composition. Constrained to [`UiListValueEditor`](UiListValueEditor.md)`<T>`. |

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `key` | [`UiListKey`](UiListKey.md) | Read-only. Stable identity from the owned list value. |
| `item` | `T \| undefined` | Read-only. Current draft row value. A stale key resolves to `undefined`. |
| `editor` | `E \| undefined` | Read-only. Existing editor associated with the row, when present. |
| `bindings` | `{ readonly removeButton:` [`UiButtonBinding`](UiButtonBinding.md)`; }` | Read-only. Row actions, including its remove-button binding. |

## Usage

- `key:` [`UiListKey`](UiListKey.md) preserves numeric versus string identity.
- `item: T | undefined` is the current last successfully projected typed record.
- `editor: E | undefined` is the borrowed current row editor.
- `bindings.removeButton:` [`UiButtonBinding`](UiButtonBinding.md) supplies live availability, loading and immediate draft removal.

Guard editor before using its fields in a slot finishing a stale render. Unknown, removed and disposed targets return undefined and an unavailable removal action. A retained row handle belongs to its original editor identity; reinserting the same key creates a fresh handle and leaves the old action unavailable. Do not dispose a borrowed editor or submit its last-valid item projection.

Core owns identity-safe lookup and stable bindings. Backends render actions and focus targets. Verify retained identity on ordinary projection updates, safe removal during rendering, key reuse and numeric/string separation. [Usage](../../guides/collection-editors.md).
