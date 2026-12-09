# UiRangeFilterEditorBinding

`UiRangeFilterEditorBinding<T>` exposes the range pattern's existing field/entry controls to a view. It has readonly pattern='range' and these members: field: UiFieldControl<UiFilterRange<T>, UiRangeFilterDraft>; optional minimumLabel, maximumLabel, minimumPlaceholder, maximumPlaceholder, applyLabel and clearLabel (UiTextSource); optional inputmode: text/decimal.

## API

### Import

```ts
import type { UiRangeFilterEditorBinding } from '@uninterface/uninterface'
```

### Declaration

```ts
import type {
  UiFieldControl,
  UiFilterRange,
  UiRangeFilterDraft,
  UiTextSource,
} from '@uninterface/uninterface'

export interface UiRangeFilterEditorBinding<T> {
  readonly pattern: 'range'
  readonly field: UiFieldControl<UiFilterRange<T>, UiRangeFilterDraft>
  readonly minimumLabel?: UiTextSource
  readonly maximumLabel?: UiTextSource
  readonly minimumPlaceholder?: UiTextSource
  readonly maximumPlaceholder?: UiTextSource
  readonly applyLabel?: UiTextSource
  readonly clearLabel?: UiTextSource
  readonly inputmode?: 'text' | 'decimal'
}
```

### Type parameters

| Type parameter | Meaning |
| --- | --- |
| `T` | Business value of each range boundary. |

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `pattern` | `'range'` | Read-only. Discriminator for the range editor. |
| `field` | [`UiFieldControl`](UiFieldControl.md)`<`[`UiFilterRange`](UiFilterRange.md)`<T>,` [`UiRangeFilterDraft`](UiRangeFilterDraft.md)`>` | Read-only. Field holding the typed range and editable boundary draft. |
| `minimumLabel` | [`UiTextSource`](UiTextSource.md) | Optional. Read-only. Localizable label for the lower boundary. |
| `maximumLabel` | [`UiTextSource`](UiTextSource.md) | Optional. Read-only. Localizable label for the upper boundary. |
| `minimumPlaceholder` | [`UiTextSource`](UiTextSource.md) | Read-only. Optional hint in the lower-bound editor. |
| `maximumPlaceholder` | [`UiTextSource`](UiTextSource.md) | Read-only. Optional hint in the upper-bound editor. |
| `applyLabel` | [`UiTextSource`](UiTextSource.md) | Optional. Read-only. Localizable override for the Apply action. |
| `clearLabel` | [`UiTextSource`](UiTextSource.md) | Optional. Read-only. Localizable override for the Clear action. |
| `inputmode` | `'text' \| 'decimal'` | Optional. Read-only. Input mode for boundary editors. |

## Usage

Use the stable typed range editor references for draft changes. Follow [the custom adaptation contract](../../guides/filter-adaptations.md#implement-an-application-presentation) for validation, completion and lifecycle.