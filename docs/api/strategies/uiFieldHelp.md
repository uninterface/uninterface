# uiFieldHelp

Field help: Choose whether helper text remains beside a visible error or yields to that error. The field owns the helper content; this strategy only controls its relationship to failure feedback.

<a name="purpose"></a>

<a name="api-and-values"></a>

## API

### Import

```ts
import { uiFieldHelp } from '@uninterface/uninterface'
```

### Declaration

```ts
import type { UiStrategyFactory } from '@uninterface/uninterface'

export declare const uiFieldHelp: UiStrategyFactory<'replace-help' | 'together'>
```

### Parameters

| Parameter | Type | Meaning |
| --- | --- | --- |
| `value` | `'together' \| 'replace-help'` | Required. The [policy](#accepted-values) for retaining or replacing helper text while an error is visible. |
| `options` | `{ scope?:` [`UiStrategyScope`](../types/UiStrategyScope.md) `}` | Optional. Use `options.scope` to set [target, depth and boundary limits](../types/UiStrategyScope.md). Omit it to apply the regular logical scope. |

### Returns

| Return value | Meaning |
| --- | --- |
| [`UiStrategyDeclaration`](../types/UiStrategyDeclaration.md) | An immutable declaration to pass to [`UiStrategy.use`](../components/UiStrategy.md#props). |

### Accepted values

| Value | Meaning |
|---|---|
| `together` | Keep helper text and visible errors together. |
| `replace-help` | Hide helper text while an error is displayed; restore it after correction/reset or error suppression. |

### Scope and resolution

#### Recommended default

The core recommends `replace-help`, focusing feedback on the error until it is resolved. A backend can choose a different ordinary policy; consult its documented default when unspecified.

Core recommendations are best-default intent values, not mandatory active declarations. Backends may choose different defaults when unspecified.

#### Fallback relationships

These are alternative policies, not levels of specificity. Neither generalizes to the other. If a backend cannot express the requested relationship, it retains its ordinary supported policy. Omission also leaves that policy to the backend.

There is no show/default value: this concern describes coexistence, not general helper visibility. Replacement removes only the hidden helper’s description association and restores it afterward. Unrelated descriptions remain. An error hidden by validation-failure none must not displace the helper.

<a name="use-and-implementation-responsibility"></a>

## Usage

Keep field instructions visible alongside the validation error. Pass `persistentHelp` to `UiStrategy.use` around that region.

```ts
import { uiFieldHelp } from '@uninterface/uninterface'

const persistentHelp = uiFieldHelp('together')
```

## Implementation responsibility

Use the declaration with `UiStrategy.use`. See [strategy scope and barriers](../../guides/strategies.md#block-incoming-policy) and [strategy agreement](../../contracts/strategy.md#queries-and-agreement) for conflict and fallback rules.

Backends own concrete markup, native integration, theme and fulfillment; strategies preserve business/control state and accessibility. Invalid common values throw. The corresponding shared query is [uiFieldHelpQuery](../constants/uiFieldHelpQuery.md).

<a name="verification"></a>

## Observable verification

Display and clear an error under both policies. Check helper/error coexistence, restoration and accessible description IDs, including when failure feedback is suppressed.
