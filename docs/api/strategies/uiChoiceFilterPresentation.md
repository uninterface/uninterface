# uiChoiceFilterPresentation

Selects an actual choice filter view implementation, not a parameter profile.

## API

### Import

```ts
import { uiChoiceFilterPresentation } from '@uninterface/uninterface'
```

### Declaration

```ts
import type {
  UiChoiceFilterEditorBinding,
  UiFilterSelection,
  UiStrategyFactory,
} from '@uninterface/uninterface'

export declare const uiChoiceFilterPresentation: UiStrategyFactory<
  UiFilterSelection<UiChoiceFilterEditorBinding<any>>
>
```

### Parameters

| Parameter | Type | Meaning |
| --- | --- | --- |
| `value` | [`UiFilterSelection`](../types/UiFilterSelection.md)`<`[`UiChoiceFilterEditorBinding`](../types/UiChoiceFilterEditorBinding.md)`<any>>` | Required. A stable [choice filter adaptation or selector](../types/UiFilterSelection.md) compatible with the choice editor binding. |
| `options` | `{ scope?:` [`UiStrategyScope`](../types/UiStrategyScope.md) `}` | Optional. Use `options.scope` to set [target, depth and boundary limits](../types/UiStrategyScope.md). Omit it to apply the regular logical scope. |

### Returns

| Return value | Meaning |
| --- | --- |
| [`UiStrategyDeclaration`](../types/UiStrategyDeclaration.md) | An immutable declaration to pass to [`UiStrategy.use`](../components/UiStrategy.md#props). |

### Accepted values

Accepts a stable adaptation object or synchronous reactive selector receiving UiFilterViewContext.

### Scope and resolution

Attach with `UiStrategy` to the `collection-filter` target. Selector and object-identity agreement follow [the filter selection rules](../../guides/filter-adaptations.md#select-by-context-or-explicit-strategy).

Choose a choice adaptation compatible with the editor’s value semantics. See [custom view implementation](../../guides/filter-adaptations.md#implement-an-application-presentation) for typed context, completion and presentation responsibilities.

## Usage

Request the select-based choice editor in a collection filter host. Pass `choiceEditor` to `UiStrategy.use` around that region.

```ts
import { filterChoiceSelect, uiChoiceFilterPresentation } from '@uninterface/uninterface'

const choiceEditor = uiChoiceFilterPresentation(filterChoiceSelect)
```

## Observable verification

Exercise the [filter adaptation acceptance cases](../../guides/filter-adaptations.md#observable-checks) with this pattern.