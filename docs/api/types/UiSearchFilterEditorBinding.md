# UiSearchFilterEditorBinding

`UiSearchFilterEditorBinding` exposes the search pattern's existing field/entry controls to a view. It has readonly pattern='search' and these members: field: UiFieldControl<string, string>; optional placeholder and searchLabel (UiTextSource).

## API

### Import

```ts
import type { UiSearchFilterEditorBinding } from '@uninterface/uninterface'
```

### Declaration

```ts
import type { UiFieldControl, UiTextSource } from '@uninterface/uninterface'

export interface UiSearchFilterEditorBinding {
  readonly pattern: 'search'
  readonly field: UiFieldControl<string, string>
  readonly placeholder?: UiTextSource
  readonly searchLabel?: UiTextSource
}
```

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `pattern` | `'search'` | Read-only. Discriminator for the search editor. |
| `field` | [`UiFieldControl`](UiFieldControl.md)`<string, string>` | Read-only. Field that carries the editable and accepted search text. |
| `placeholder` | [`UiTextSource`](UiTextSource.md) | Read-only. Optional hint in the search field. |
| `searchLabel` | [`UiTextSource`](UiTextSource.md) | Optional. Read-only. Localizable accessible label for the search field. |

## Usage

Use the stable typed search editor references for draft changes. Follow [the custom adaptation contract](../../guides/filter-adaptations.md#implement-an-application-presentation) for validation, completion and lifecycle.