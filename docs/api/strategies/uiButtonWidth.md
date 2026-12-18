# uiButtonWidth

Requests the width of standalone text-labelled buttons within a logical region.

## API

### Import

```ts
import { uiButtonWidth } from '@uninterface/uninterface'
```

### Declaration

```ts
import type { UiStrategyFactory } from '@uninterface/uninterface'

export declare const uiButtonWidth: UiStrategyFactory<'content' | 'full'>
```

### Parameters

| Parameter | Type | Meaning |
| --- | --- | --- |
| `value` | `'content' \| 'full'` | Required. The [width policy](#accepted-values) for participating text-labelled buttons. |
| `options` | `{ scope?:` [`UiStrategyScope`](../types/UiStrategyScope.md) `}` | Optional. Use `options.scope` to set [target, depth and boundary limits](../types/UiStrategyScope.md). Omit it to apply the regular logical scope. |

### Returns

| Return value | Meaning |
| --- | --- |
| [`UiStrategyDeclaration`](../types/UiStrategyDeclaration.md) | An immutable declaration to pass to [`UiStrategy.use`](../components/UiStrategy.md#props). |

### Accepted values

| Value | Meaning |
| --- | --- |
| `content` | Fit the button to its contents within the available width. |
| `full` | Fill the width offered by the parent allocation. |

### Scope and resolution

Omission or conflicting answers retains the backend default. Equal values agree. Scope and
family or query barriers follow the ordinary strategy rules.

Layout owns the offered space; this strategy determines whether the button fills it. A full-width button cannot exceed a narrow parent allocation. Height, appearance, loading, disabling and action semantics remain unchanged. Icon-only buttons, members of [`UiButtonGroup`](../components/UiButtonGroup.md) and actions in a parent UiInputFrame keep their own geometry and ignore individual width requests. An icon request without artwork falls back to a text button and can consume the width request.

## Usage

In this template excerpt, `mobile` is a reactive layout flag supplied by the application.
Import `UiStrategy`, `UiLayout` and `UiButton` alongside `uiButtonWidth` from Core.

```vue
<UiStrategy :use="uiButtonWidth(mobile ? 'full' : 'content')">
  <UiLayout :direction="mobile ? 'vertical' : 'horizontal'" :wrap="!mobile">
    <UiButton>First action</UiButton>
    <UiButton>Second action</UiButton>
  </UiLayout>
</UiStrategy>
```

For a settings panel, scope the strategy to the action area and choose full width in a narrow layout and content width in a wider layout. Block incoming width requests at that scope if the panel owns the action layout. Keep the strategy outside unrelated fields, previews and business actions.

## Implementation responsibility

Supporting backends integrate this query via `useUiButtonPresentation` or `useUiToggleButtonPresentation` and declare strategy.button-width.v1. Stretch the actual control as well as its containment wrapper. Use compatible native width facilities or adapt the existing containment host. Keep focus, native sizing and accessible helpers intact. Use [uiButtonWidthQuery](../constants/uiButtonWidthQuery.md) to answer/block the concern from custom strategies.

## Observable verification

Verify agreement/conflicts, blocking, desktop/mobile transitions without remounting, text-button stretch, icon/input-frame exclusions and unchanged click/disabled behavior. DOM checks establish selection and wiring; browser checks must confirm equal full widths, narrow/RTL containment and focus appearance.
