# UiChoiceFilterEditorBinding

`UiChoiceFilterEditorBinding<V>` exposes the choice pattern's existing field/entry controls to a view. It has readonly pattern='choice' and these members: field: UiFieldControl<V, V>; choices: UiEntryControl; selection: single/multiple; optional applyLabel and clearLabel (UiTextSource).

## API

### Import

```ts
import type { UiChoiceFilterEditorBinding } from '@uninterface/uninterface'
```

### Declaration

```ts
import type {
  UiEntryControl,
  UiFieldControl,
  UiTextSource,
} from '@uninterface/uninterface'

export interface UiChoiceFilterEditorBinding<
  V extends string | readonly string[] = string | readonly string[],
> {
  readonly pattern: 'choice'
  readonly field: UiFieldControl<V, V>
  readonly choices: UiEntryControl
  readonly selection: 'single' | 'multiple'
  readonly applyLabel?: UiTextSource
  readonly clearLabel?: UiTextSource
}
```

### Type parameters

| Type parameter | Meaning |
| --- | --- |
| `V` | Accepted criterion value. Constrained to `string \| readonly string[]`. Defaults to `string \| readonly string[]`. |

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `pattern` | `'choice'` | Read-only. Discriminator for the choice editor. |
| `field` | [`UiFieldControl`](UiFieldControl.md)`<V, V>` | Read-only. Field that holds the draft choice or choices. |
| `choices` | [`UiEntryControl`](UiEntryControl.md) | Read-only. Entry control that serves and describes the available choices. |
| `selection` | `'single' \| 'multiple'` | Read-only. Use `'single'` for a string criterion or `'multiple'` for an array criterion. |
| `applyLabel` | [`UiTextSource`](UiTextSource.md) | Optional. Read-only. Localizable override for the Apply action. |
| `clearLabel` | [`UiTextSource`](UiTextSource.md) | Optional. Read-only. Localizable override for the Clear action. |

## Usage

Use the stable typed choice editor references for draft changes. Follow [the custom adaptation contract](../../guides/filter-adaptations.md#implement-an-application-presentation) for validation, completion and lifecycle.