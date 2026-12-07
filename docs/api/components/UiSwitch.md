# UiSwitch

Binary setting editor. Import from `@uninterface/uninterface` in an application initialized by createUiApplication.

## API

### Props

| Prop | Type | Default | Meaning |
| --- | --- | --- | --- |
| `zOrder` | `UiZOrder` | Omitted | Outward stacking identity. [Stacking](../../guides/dynamic-z-order.md) |
| `disabled` | `boolean` | `false` | Adds a local availability restriction. |
| `readonly` | `boolean` | `false` | Allows reading the current value and prevents edits. |

### Slots

None.

### Events

None.

### Native listeners

| Listener or mode | Target | Behavior |
| --- | --- | --- |
| Supported DOM observations | Native switch surface | Use the backend’s native switch surface for supported target observation. The switch owns its role, checked state and field associations. The field draft gives a portable observation route across native and toolkit controls. |

### Strategies

| Strategy | Logical target | Effect and precedence |
| --- | --- | --- |
| [`uiControlSize`](../../strategies/uiControlSize.md) | `switch-editor` | The backend resolves supported sizes and uses its default when no eligible request applies. Labels and feedback follow the owning [UiField](UiField.md#strategies). |

### Template refs

| Method | Signature | Behavior |
| --- | --- | --- |
| `focus` | `focus(): Promise<boolean \| null>` | Addresses the current mounted target. A missing, disabled or unattainable target returns `false`. See [focus results](../../guides/controls.md#focus). |

## Usage

`disabled?: boolean` and `readonly?: boolean` default to false. Requires a surrounding UiField with boolean editing values; use a field codec for business values. No independent model, public events or slots. Exposes the [shared focus handle](../../guides/controls.md#focus) and requires backend `control.focus.v1`. Standard target attributes/listeners reach the control.

```vue
<UiField :field="enabled" label="Notifications"><UiSwitch /></UiField>
```

## Ownership and implementation

Core writes and validates the field after accepted activation. Backends render switch semantics followed by its label, with keyboard Space activation and named checked/disabled/readonly state. False is a valid value, not missing. Color is not part of this API.

See the [binary setting editor guide](../../guides/controls.md) for setup and composition.

## Observable verification

Verify pointer/Space toggle, readonly and disabled preservation, codec translation, and baseline reset.

## Stacking

`zOrder?: UiZOrder` requests outward stacking. See [dynamic stacking](../../guides/dynamic-z-order.md) for identity, scope, lifetime, backend rendering obligations and overlap checks.

## Label presentation

Labels and group headings remain visible even under `uiFieldLabels('hidden')`. Individual option labels stay beside their controls. Standalone checkbox/switch labels are adjacent except with the explicitly selected separated arrangement. [uiCheckablePresentation](../../strategies/uiCheckablePresentation.md) selects flushed, control-aligned or separated placement; omission uses `adapt`. Backends own native markup, responsive stacking and logical-direction alignment. Changes preserve the control, value, focus and label activation. See the [shared principles](../../guides/design-principles.md#checkable-control-labels).
