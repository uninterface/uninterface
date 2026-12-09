# UiRangeFilterDefinition

`UiRangeFilterDefinition<F, T>` is `Omit<UiCollectionFilterDefinition<F, UiFilterRange<T>>, 'createEditor'>` plus the range editor requirements. Required bound codec and finite comparator; optional invalidRange, whole-range rules, bound labels/placeholders, inputmode and action labels.

## API

### Import

```ts
import type { UiRangeFilterDefinition } from '@uninterface/uninterface'
```

### Declaration

```ts
import type {
  UiCodec,
  UiCollectionFilterDefinition,
  UiFilterRange,
  UiTextSource,
  UiValidationRule,
} from '@uninterface/uninterface'
import type { UiMessageDescriptor } from '@uninterface/uninterface/i18n'

export type UiRangeFilterDefinition<F, T> = Omit<
  UiCollectionFilterDefinition<F, UiFilterRange<T>>,
  'createEditor'
> & {
  readonly codec: UiCodec<T, string>
  readonly compare: (minimum: T, maximum: T) => number
  readonly invalidRange?:
    | string
    | UiMessageDescriptor
    | (() => string | UiMessageDescriptor)
  readonly rules?: readonly UiValidationRule<UiFilterRange<T>>[]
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
| `F` | Business filter payload carried by the collection query. |
| `T` | Business value of each range boundary. |

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `codec` | [`UiCodec`](UiCodec.md)`<T, string>` | Read-only. Parse and format each typed range boundary. |
| `compare` | `(minimum: T, maximum: T) => number` | Read-only. Compare minimum and maximum in the business domain. |
| `invalidRange` | `string \|` [`UiMessageDescriptor`](UiMessageDescriptor.md) `\| (() => string \|` [`UiMessageDescriptor`](UiMessageDescriptor.md)`)` | Optional. Read-only. Feedback to publish when both parsed bounds are present and out of order. |
| `rules` | `readonly` [`UiValidationRule`](UiValidationRule.md)`<`[`UiFilterRange`](UiFilterRange.md)`<T>>[]` | Optional. Read-only. Extra validation rules for the completed criterion. |
| `minimumLabel` | [`UiTextSource`](UiTextSource.md) | Optional. Read-only. Localizable label for the lower boundary. |
| `maximumLabel` | [`UiTextSource`](UiTextSource.md) | Optional. Read-only. Localizable label for the upper boundary. |
| `minimumPlaceholder` | [`UiTextSource`](UiTextSource.md) | Read-only. Optional hint in the lower-bound editor. |
| `maximumPlaceholder` | [`UiTextSource`](UiTextSource.md) | Read-only. Optional hint in the upper-bound editor. |
| `applyLabel` | [`UiTextSource`](UiTextSource.md) | Optional. Read-only. Localizable override for the Apply action. |
| `clearLabel` | [`UiTextSource`](UiTextSource.md) | Optional. Read-only. Localizable override for the Clear action. |
| `inputmode` | `"text" \| "decimal"` | Optional. Read-only. Input mode for boundary editors. |

## Usage

The range definition supplies criterion semantics and editor options under the [shared business definition](../../guides/filter-patterns.md#business-definition). The factory creates and registers the editor.

See [createUiRangeFilterControl](../functions/createUiRangeFilterControl.md) and [built-in filters](../../guides/filter-patterns.md) for examples and exact range/choice conventions. Verify the criterion type, current-query writes, localized labels, default completion and disposal; incompatible selection/criterion combinations should fail at type checking or factory validation.

The definition uses the [`UiCollectionFilterDefinition`](UiCollectionFilterDefinition.md) fields except `createEditor`. The pattern factory supplies the editor.
