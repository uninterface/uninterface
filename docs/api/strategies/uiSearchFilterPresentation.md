# uiSearchFilterPresentation

Selects an actual search filter view implementation, not a parameter profile.

## API

### Import

```ts
import { uiSearchFilterPresentation } from '@uninterface/uninterface'
```

### Declaration

```ts
import type {
  UiFilterSelection,
  UiSearchFilterEditorBinding,
  UiStrategyFactory,
} from '@uninterface/uninterface'

export declare const uiSearchFilterPresentation: UiStrategyFactory<
  UiFilterSelection<UiSearchFilterEditorBinding>
>
```

### Parameters

| Parameter | Type | Meaning |
| --- | --- | --- |
| `value` | [`UiFilterSelection`](../types/UiFilterSelection.md)`<`[`UiSearchFilterEditorBinding`](../types/UiSearchFilterEditorBinding.md)`>` | Required. A stable [search filter adaptation or selector](../types/UiFilterSelection.md) compatible with the search editor binding. |
| `options` | `{ scope?:` [`UiStrategyScope`](../types/UiStrategyScope.md) `}` | Optional. Use `options.scope` to set [target, depth and boundary limits](../types/UiStrategyScope.md). Omit it to apply the regular logical scope. |

### Returns

| Return value | Meaning |
| --- | --- |
| [`UiStrategyDeclaration`](../types/UiStrategyDeclaration.md) | An immutable declaration to pass to [`UiStrategy.use`](../components/UiStrategy.md#props). |

### Accepted values

Accepts a stable adaptation object or synchronous reactive selector receiving UiFilterViewContext.

### Scope and resolution

Attach with `UiStrategy` to the `collection-filter` target. Selector and object-identity agreement follow [the filter selection rules](../../guides/filter-adaptations.md#select-by-context-or-explicit-strategy).

Choose a search adaptation compatible with the editor’s value semantics. See [custom view implementation](../../guides/filter-adaptations.md#implement-an-application-presentation) for typed context, completion and presentation responsibilities.

## Usage

Explicitly choose the built-in search editor for the collection filters in a region. Pass `searchEditor` to `UiStrategy.use` around that region.

```ts
import { filterSearchInput, uiSearchFilterPresentation } from '@uninterface/uninterface'

const searchEditor = uiSearchFilterPresentation(filterSearchInput)
```

## Observable verification

Exercise the [filter adaptation acceptance cases](../../guides/filter-adaptations.md#observable-checks) with this pattern.