# uiRangeFilterPresentation

Selects an actual range filter view implementation, not a parameter profile.

## API

### Import

```ts
import { uiRangeFilterPresentation } from '@uninterface/uninterface'
```

### Declaration

```ts
import type {
  UiFilterSelection,
  UiRangeFilterEditorBinding,
  UiStrategyFactory,
} from '@uninterface/uninterface'

export declare const uiRangeFilterPresentation: UiStrategyFactory<
  UiFilterSelection<UiRangeFilterEditorBinding<any>>
>
```

### Parameters

| Parameter | Type | Meaning |
| --- | --- | --- |
| `value` | [`UiFilterSelection`](../types/UiFilterSelection.md)`<`[`UiRangeFilterEditorBinding`](../types/UiRangeFilterEditorBinding.md)`<any>>` | Required. A stable [range filter adaptation or selector](../types/UiFilterSelection.md) compatible with the range editor binding. |
| `options` | `{ scope?:` [`UiStrategyScope`](../types/UiStrategyScope.md) `}` | Optional. Use `options.scope` to set [target, depth and boundary limits](../types/UiStrategyScope.md). Omit it to apply the regular logical scope. |

### Returns

| Return value | Meaning |
| --- | --- |
| [`UiStrategyDeclaration`](../types/UiStrategyDeclaration.md) | An immutable declaration to pass to [`UiStrategy.use`](../components/UiStrategy.md#props). |

### Accepted values

Accepts a stable adaptation object or synchronous reactive selector receiving UiFilterViewContext.

### Scope and resolution

Attach with `UiStrategy` to the `collection-filter` target. Selector and object-identity agreement follow [the filter selection rules](../../guides/filter-adaptations.md#select-by-context-or-explicit-strategy).

Choose a range adaptation compatible with the editor’s value semantics. See [custom view implementation](../../guides/filter-adaptations.md#implement-an-application-presentation) for typed context, completion and presentation responsibilities.

## Usage

Request stacked minimum and maximum inputs in a collection filter host. Pass `rangeEditor` to `UiStrategy.use` around that region.

```ts
import { filterRangeStacked, uiRangeFilterPresentation } from '@uninterface/uninterface'

const rangeEditor = uiRangeFilterPresentation(filterRangeStacked)
```

## Observable verification

Exercise the [filter adaptation acceptance cases](../../guides/filter-adaptations.md#observable-checks) with this pattern.