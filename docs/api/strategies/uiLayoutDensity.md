# uiLayoutDensity

Request closer or wider separation between related layout items without choosing CSS gaps or changing their data/control ownership. Implemented for [`UiLayout`](../components/UiLayout.md), [`UiFlowLayout`](../components/UiFlowLayout.md), [`UiStartEndLayout`](../components/UiStartEndLayout.md) and [`UiGridLayout`](../components/UiGridLayout.md). See [layout density](../../guides/layout-density.md) for an independent-checkbox example.

<a name="purpose"></a>

<a name="api-and-values"></a>

## API

### Import

```ts
import { uiLayoutDensity } from '@uninterface/uninterface'
```

### Declaration

```ts
import type {
  UiLayoutDensity,
  UiStrategyFactory,
} from '@uninterface/uninterface'

export declare const uiLayoutDensity: UiStrategyFactory<UiLayoutDensity>
```

### Parameters

| Parameter | Type | Meaning |
| --- | --- | --- |
| `value` | [`UiLayoutDensity`](../types/UiLayoutDensity.md) | Required. The ordinal [spacing preference](#accepted-values) for eligible layouts. |
| `options` | `{ scope?:` [`UiStrategyScope`](../types/UiStrategyScope.md) `}` | Optional. Use `options.scope` to set [target, depth and boundary limits](../types/UiStrategyScope.md). Omit it to apply the regular logical scope. |

### Returns

| Return value | Meaning |
| --- | --- |
| [`UiStrategyDeclaration`](../types/UiStrategyDeclaration.md) | An immutable declaration to pass to [`UiStrategy.use`](../components/UiStrategy.md#props). |

### Accepted values

| Value | Meaning |
|---|---|
| `-1` | More compact peer spacing |
| `0` | Backend default peer spacing |
| `1` | More spacious peer spacing |

### Scope and resolution

The initial supported scale is `-1 | 0 | 1`. Other numbers, fractions, nonfinite values and strings throw. Levels are ordinal, not pixels, multipliers or additive offsets. Negative means more compact and positive means more spacious; additional levels are not currently supported.

#### Recommended default

Omit the strategy for ordinary use. Zero explicitly requests the same spacing as the backend default. No application-level density choice is required.

#### Fallback relationships

Optional backend level mappings declare support; unsupported answers are ignored. No answer or disagreement retains the backend default. Zero always selects the backend's ordinary peer-spacing descriptor. Requests do not add together, and a local zero does not override an inherited negative request: block the incoming query when resetting it.

<a name="use-and-implementation-responsibility"></a>

## Usage

Request compact spacing for a group of related filters. Pass `compactFilters` to `UiStrategy.use` around that region.

```ts
import { uiLayoutDensity } from '@uninterface/uninterface'

const compactFilters = uiLayoutDensity(-1)
```

## Implementation responsibility

Apply through UiStrategy.use. Layout targets are `layout` (including UiFlowLayout and UiStartEndLayout) and `grid-layout`. Target, depth and stopAt scopes and family/query barriers follow the [strategy guide](../../guides/strategies.md). Supported answers require unanimity before rendering. [uiLayoutDensityQuery](../constants/uiLayoutDensityQuery.md) allows custom contributors and query barriers.

Core owns scope and agreement. Backends own actual spacing through their static layout presentation module. Density changes peer separation, including documented backend removal of surplus row whitespace around direct control items. It does not scale control surfaces/hit targets, fonts, content/frame insets or adjoining UiRegionLayout allocations. Nested participating layouts inherit within the declared limits; there is no inherited CSS gap that bypasses a barrier. Forms, choice groups, lists and tables do not directly consume this strategy in this implementation.

<a name="verification"></a>

## Observable verification

Change levels and remove the declaration; check default restoration, retained child identity/draft/focus, target/depth/stopAt boundaries, query resets and conflicting requests. Confirm grid gaps change on both axes and region allocations remain adjoining. The shared DOM regression runs against each backend; real-browser spacing, wrapping and focus geometry remain separate acceptance checks.
