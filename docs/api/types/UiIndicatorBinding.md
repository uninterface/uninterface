# UiIndicatorBinding

A read-only reactive projection from a controller to [`UiIndicator`](../components/UiIndicator.md).

## API

### Import

```ts
import type { UiIndicatorBinding } from '@uninterface/uninterface'
```

### Declaration

```ts
import type { UiThemeColor } from '@uninterface/uninterface'

export interface UiIndicatorBinding {
  readonly target: 'indicator'
  readonly visible: boolean
  readonly count?: number
  readonly label?: string
  readonly color?: UiThemeColor
}
```

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `target` | `'indicator'` | Read-only. Identifies the indicator presentation contract. |
| `visible` | `boolean` | Read-only. Whether the marker is shown. |
| `count` | `number` | Optional. Read-only. Current count, when the indicator displays one. |
| `label` | `string` | Optional. Read-only. Resolved accessible explanation of the indicator. |
| `color` | [`UiThemeColor`](UiThemeColor.md) | Optional. Read-only. Semantic color role for the marker. |

## Usage

Project values through reactive getters or an equivalent reactive object.
Supply an omitted count for a dot, zero to hide, or a positive safe integer
for a count. A label can describe the full count regardless of the view's
display cap. A controller can project a semantic color for its state.

Pass the same binding to multiple views of the same marker. The producer
owns the state, accessible wording, and lifecycle. Consumers read it live.
Supply count and label only through the binding. The view selects placement,
host, and cap. Local color takes precedence, and local visibility can
suppress a visible binding. A controller can project an invisible state
when disposed. This display-only contract carries no action.

Core provides `indicator.binding.v1`. Verify reactive values from an
independent producer, zero and reappearance, simultaneous views, local
visibility and color, and a stable host across updates.
