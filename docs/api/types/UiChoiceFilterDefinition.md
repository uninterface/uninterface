# UiChoiceFilterDefinition

`UiChoiceFilterDefinition<F, V>` is `Omit<UiCollectionFilterDefinition<F, V>, 'createEditor'>` (where V extends string or readonly string[]) plus the choice editor requirements. selection matches the criterion (single/string or multiple/array), options supplies UiEntrySource; optional rules, applyLabel and clearLabel.

## API

### Import

```ts
import type { UiChoiceFilterDefinition } from '@uninterface/uninterface'
```

### Declaration

```ts
import type {
  UiCollectionFilterDefinition,
  UiEntrySource,
  UiTextSource,
  UiValidationRule,
} from '@uninterface/uninterface'

export type UiChoiceFilterDefinition<
  F,
  V extends string | readonly string[],
> = Omit<UiCollectionFilterDefinition<F, V>, 'createEditor'> & {
  readonly selection: V extends string ? 'single' : 'multiple'
  readonly options: UiEntrySource
  readonly rules?: readonly UiValidationRule<V>[]
  readonly applyLabel?: UiTextSource
  readonly clearLabel?: UiTextSource
}
```

### Type parameters

| Type parameter | Meaning |
| --- | --- |
| `F` | Business filter payload carried by the collection query. |
| `V` | Accepted criterion value. Constrained to `string \| readonly string[]`. |

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `selection` | `V extends string ? "single" : "multiple"` | Read-only. Use `'single'` for a string criterion or `'multiple'` for an array criterion. |
| `options` | [`UiEntrySource`](UiEntrySource.md) | Read-only. Entry source that supplies available choices. |
| `rules` | `readonly` [`UiValidationRule`](UiValidationRule.md)`<V>[]` | Optional. Read-only. Extra validation rules for the completed criterion. |
| `applyLabel` | [`UiTextSource`](UiTextSource.md) | Optional. Read-only. Localizable override for the Apply action. |
| `clearLabel` | [`UiTextSource`](UiTextSource.md) | Optional. Read-only. Localizable override for the Clear action. |

## Usage

The choice definition supplies criterion semantics and editor options under the [shared business definition](../../guides/filter-patterns.md#business-definition). The factory creates and registers the editor.

See [createUiChoiceFilterControl](../functions/createUiChoiceFilterControl.md) and [built-in filters](../../guides/filter-patterns.md) for examples and exact range/choice conventions. Verify the criterion type, current-query writes, localized labels, default completion and disposal; incompatible selection/criterion combinations should fail at type checking or factory validation.

The definition uses the [`UiCollectionFilterDefinition`](UiCollectionFilterDefinition.md) fields except `createEditor`. The pattern factory supplies the editor.
