# uiRequiredAnnotations

Required annotations: Show, position or hide the visual annotation identifying a required field. This does not make a field required, add validation rules, or establish form participation.

<a name="purpose"></a>

<a name="api-and-values"></a>

## API

### Import

```ts
import { uiRequiredAnnotations } from '@uninterface/uninterface'
```

### Declaration

```ts
import type { UiStrategyFactory } from '@uninterface/uninterface'

export declare const uiRequiredAnnotations: UiStrategyFactory<
  'prefix' | 'suffix' | 'yes' | 'no'
>
```

### Parameters

| Parameter | Type | Meaning |
| --- | --- | --- |
| `value` | `'prefix' \| 'suffix' \| 'yes' \| 'no'` | Required. The [visibility or placement](#accepted-values) to request for the required-field marker. |
| `options` | `{ scope?:` [`UiStrategyScope`](../types/UiStrategyScope.md) `}` | Optional. Use `options.scope` to set [target, depth and boundary limits](../types/UiStrategyScope.md). Omit it to apply the regular logical scope. |

### Returns

| Return value | Meaning |
| --- | --- |
| [`UiStrategyDeclaration`](../types/UiStrategyDeclaration.md) | An immutable declaration to pass to [`UiStrategy.use`](../components/UiStrategy.md#props). |

### Accepted values

| Value | Meaning |
|---|---|
| `yes` | Show the annotation using backend-default placement. |
| `prefix` | Show it before the label. |
| `suffix` | Show it after the label. |
| `no` | Hide the visual annotation. |

### Scope and resolution

#### Recommended default

Use `yes` to disclose required fields while leaving placement to the backend. Omission allows native/backend annotation defaults, including configured visibility; explicit yes enables the annotation.

Core recommendations are best-default intent values, not mandatory active declarations. Backends may choose different defaults when unspecified.

#### Fallback relationships

Unsupported placement generalizes as `prefix → yes` or `suffix → yes`. Yes uses the backend’s supported default placement, including application-owned native configuration; it does not mean suffix. `no` is terminal and must not fall back to a visible annotation. Only required fields are affected.

Required accessibility semantics, validation and group descriptions remain intact with no visible annotation. Optional annotations are separate and are not implemented. Themes own the marker artwork.

<a name="use-and-implementation-responsibility"></a>

## Usage

Request a prefix on required labels in a record editor. Pass `requiredLabels` to `UiStrategy.use` around that region.

```ts
import { uiRequiredAnnotations } from '@uninterface/uninterface'

const requiredLabels = uiRequiredAnnotations('prefix')
```

## Implementation responsibility

Use the declaration with `UiStrategy.use`. See [strategy scope and barriers](../../guides/strategies.md#block-incoming-policy) and [strategy agreement](../../contracts/strategy.md#queries-and-agreement) for conflict and fallback rules.

Backends own concrete markup, native integration, theme and fulfillment; strategies preserve business/control state and accessibility. Invalid common values throw. The corresponding shared query is [uiRequiredAnnotationsQuery](../constants/uiRequiredAnnotationsQuery.md).

<a name="verification"></a>

## Observable verification

Resolve yes and omission to prefix/suffix/no before rendering. Compare yes with
the explicit placement matching the current backend configuration: marker
markup, spacing and native integration must be identical. Reactive configuration
changes update resolution without replacing the editor.

Check prefix, suffix, yes and no on ordinary, checkbox and grouped fields. Vary native default placement/visibility, ensure one visible marker, and retain required semantics and editing focus.
