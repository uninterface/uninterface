# uiCollectionActionVariant

Select collection record-action surfaces independently of their content.

## API

### Import

```ts
import { uiCollectionActionVariant } from '@uninterface/uninterface'
```

### Declaration

```ts
import type { UiStrategyFactory } from '@uninterface/uninterface'

export declare const uiCollectionActionVariant: UiStrategyFactory<
  'soft' | 'text' | 'bordered'
>
```

### Parameters

| Parameter | Type | Meaning |
| --- | --- | --- |
| `value` | [`UiCollectionActionVariant`](../types/UiCollectionActionVariant.md) | Required. A [record-action surface treatment](../types/UiCollectionActionVariant.md). |
| `options` | `{ scope?:` [`UiStrategyScope`](../types/UiStrategyScope.md) `}` | Optional. Use `options.scope` to set [target, depth and boundary limits](../types/UiStrategyScope.md). Omit it to apply the regular logical scope. |

### Returns

| Return value | Meaning |
| --- | --- |
| [`UiStrategyDeclaration`](../types/UiStrategyDeclaration.md) | An immutable declaration to pass to [`UiStrategy.use`](../components/UiStrategy.md#props). |

### Accepted values

| Value | Meaning |
| --- | --- |
| `bordered` | Preserve each action’s ordinary treatment, including a mix of filled and outline buttons. |
| `soft` | Request a subdued tinted surface. |
| `text` | Remove persistent fill and boundary while retaining interaction feedback. |

### Scope and resolution

The strategy applies at the `button` node of `UiCollectionButton` in table, full-width card
and grid-card record actions, including top-end actions. Header New/Refresh, filter editors,
paginators and ordinary `UiButton` content are outside this scope.

UiCollectionView.actionPresentation and UiCollectionButton.presentation continue to select text, icon+text or icon content. A bordered icon-only button retains its accessible label/hint. Missing artwork retains visible text. Semantic color, disabled/loading state, confirmation and invocation ownership are unchanged.

No declaration is automatically installed. Omission, a blocked concern or disagreement uses the backend's default collection action variant. Default is absence of a request, not a fourth strategy value; a backend may choose bordered, soft or text. Bordered preserves each action's defaultVariant, including mixed filled/outline treatments, or its text/native-icon fallback when no composition default is supplied. Explicit UiCollectionButton.variant takes precedence over strategies. Use defaultVariant for overridable business-composition defaults; ordinary consumers need not reconstruct buttons.

Equal supported answers agree; differing answers decline. Family/query blocking, target/depth/stopAt scopes and custom query answers follow the strategy protocol. When both this query and uiButtonVariant answer, their surface requests must agree after bordered resolves to each action's ordinary treatment. Disagreement in either concern or between them restores the contextual default. Generic icon does not change a collection's selected content mode. This is a concern-specific agreement, not universal local priority.

## Usage

```vue
<UiStrategy :use="uiCollectionActionVariant('soft')">
  <OrderCollection :binding="orders.bindings.list" />
</UiStrategy>
```

## Implementation responsibility

Core projects independent content/surface intent; backend views use useUiButtonPresentation and own native markup, geometry, hint, focus and visual feedback. Declare strategy.collection-action-variant.v1.

## Observable verification

Verify each surface in all content modes, explicit/default choices, blocking/agreement, reactive focus and draft retention, loading guards and destructive color. Browser visual review remains distinct from DOM wiring.
