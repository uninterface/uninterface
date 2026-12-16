# createUiExpansionControl

Creates a factory-created keyed expansion control.

## API

### Import

```ts
import { createUiExpansionControl } from '@uninterface/uninterface'
```

### Declaration

```ts
import type {
  UiExpansionControl,
  UiExpansionOptions,
} from '@uninterface/uninterface'

export declare function createUiExpansionControl(
  options?: UiExpansionOptions,
): UiExpansionControl
```

### Parameters

| Parameter | Type | Meaning |
| --- | --- | --- |
| `options` | [`UiExpansionOptions`](../types/UiExpansionOptions.md) | Expansion mode and initially expanded keys. Defaults to single mode with no expanded keys. |

### Returns

| Return value | Meaning |
| --- | --- |
| [`UiExpansionControl`](../types/UiExpansionControl.md) | An owned expansion control for keyed collapsible or drawer bindings. |

## Usage

An optional [lifetime binding](../types/UiLifetimeBinding.md) coordinates
disposal. Supply custom [lifetime policies](../types/UiLifetimeParticipation.md)
only with a binding. Deactivation preserves the session by default. Disposing
the control independently detaches it.

Create the control in the owner’s setup, then bind its keys to sharing views.

```ts
const panels = createUiExpansionControl({
  mode: 'single',
  initialExpanded: ['delivery'],
})
```

Accepts optional [`UiExpansionOptions`](../types/UiExpansionOptions.md), defaults to single mode with no open keys, and returns [`UiExpansionControl`](../types/UiExpansionControl.md). Construction needs no mounted Vue component or backend. It creates reactive state without background watchers or a global registry. The business owner selects its lifetime and disposes it explicitly; component-local ownership may use onScopeDispose(() => panels.dispose()).

Core owns coordination; bindings project each key to a UiCollapsible, and backends own presentation. Core capability: `expansion.control.v1`. Verify initialization without views, isolated owners, disposal and binding-driven coordination. See the [panels guide](../../guides/panels.md).
