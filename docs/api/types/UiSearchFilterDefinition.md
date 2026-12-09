# UiSearchFilterDefinition

`UiSearchFilterDefinition<F>` is `Omit<UiCollectionFilterDefinition<F, string>, 'createEditor'>` plus the search editor requirements. Optional codec/rules, placeholder and searchLabel.

## API

### Import

```ts
import type { UiSearchFilterDefinition } from '@uninterface/uninterface'
```

### Declaration

```ts
import type {
  UiCodec,
  UiCollectionFilterDefinition,
  UiTextSource,
  UiValidationRule,
} from '@uninterface/uninterface'

export type UiSearchFilterDefinition<F> = Omit<
  UiCollectionFilterDefinition<F, string>,
  'createEditor'
> & {
  readonly codec?: UiCodec<string, string>
  readonly rules?: readonly UiValidationRule<string>[]
  readonly placeholder?: UiTextSource
  readonly searchLabel?: UiTextSource
}
```

### Type parameters

| Type parameter | Meaning |
| --- | --- |
| `F` | Business filter payload carried by the collection query. |

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `codec` | [`UiCodec`](UiCodec.md)`<string, string>` | Read-only. Optional string-to-string transformation for the search draft. |
| `rules` | `readonly` [`UiValidationRule`](UiValidationRule.md)`<string>[]` | Optional. Read-only. Extra validation rules applied to the search criterion. |
| `placeholder` | [`UiTextSource`](UiTextSource.md) | Read-only. Optional hint in the search field. |
| `searchLabel` | [`UiTextSource`](UiTextSource.md) | Optional. Read-only. Localizable accessible label for the search field. |

## Usage

The search definition supplies criterion semantics and editor options under the [shared business definition](../../guides/filter-patterns.md#business-definition). The factory creates and registers the editor.

See [createUiSearchFilterControl](../functions/createUiSearchFilterControl.md) and [built-in filters](../../guides/filter-patterns.md) for examples and exact range/choice conventions. Verify the criterion type, current-query writes, localized labels, default completion and disposal; incompatible selection/criterion combinations should fail at type checking or factory validation.

The definition uses the [`UiCollectionFilterDefinition`](UiCollectionFilterDefinition.md) fields except `createEditor`. The pattern factory supplies the editor.
