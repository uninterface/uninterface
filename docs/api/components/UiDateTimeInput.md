# UiDateTimeInput

Datetime field editor. Use in an application initialized by createUiApplication.

## API

### Import

```ts
import { UiDateTimeInput } from '@uninterface/uninterface'
```

### Props

| Prop | Type | Default | Meaning |
| --- | --- | --- | --- |
| `binding` | [`UiTemporalInputBinding`](../types/UiTemporalInputBinding.md) | Required | Temporal editor binding of kind datetime. In [`UiField`](UiField.md), it must reference the same field. |
| `disabled` | `boolean` | `false` | Adds a local availability restriction. |
| `readonly` | `boolean` | `false` | Allows inspection and prevents edits. |
| `dateFormatWish` | `'YMD' \| 'DMY' \| 'MDY'` | Omitted | Requests date segment order where supported. Omission uses locale order. |
| `presentation` | [`UiTemporalPresentation`](../types/UiTemporalPresentation.md) | Backend default | Requests a supported temporal editor presentation. [Temporal inputs](../../guides/temporal-inputs.md) |
| `zOrder` | [`UiZOrder`](../types/UiZOrder.md) | Omitted | Outward stacking identity. [Stacking](../../guides/dynamic-z-order.md) |

### Slots

None.

### Events

None.

### Native listeners

| Listener or mode | Target | Behavior |
| --- | --- | --- |
| Single and range modes | Backend segment, picker and popup targets | Use the binding for edits and the ref for focus. Attach observations to surrounding authored content when the workflow needs a stable DOM target. |

### Strategies

| Strategy | Logical target | Effect and precedence |
| --- | --- | --- |
| [`uiControlSize`](../strategies/uiControlSize.md) | `datetime-editor` | Affects the composed surface where the adapter consumes the query. Native picker internals and field feedback follow their respective presentation contracts. |

### Template refs

| Method | Signature | Behavior |
| --- | --- | --- |
| `focus` | `focus(): Promise<boolean \| null>` | Addresses the current mounted target. A missing, disabled or unattainable target returns `false`. See [focus results](../../guides/controls.md#focus). |

## Usage

The scalar UiDateTimeInput editor is an [input-styled control](../../contracts/input-styled-controls.md), including native segments or a picker trigger where supplied. It follows the shared field placement, surface and focus agreement. Ranges present their specified endpoints, a permitted boundary-mode selector and whole-range Clear inside one shared input surface. Native range inputs fulfill this where supported. Endpoint editors share that surface while retaining their own editing semantics; narrow layouts may stack the endpoints inside it. Popup and range behavior remains governed by the temporal contract.

For standalone use, supply an accessible name with `aria-label`. Use a grouped UiField for a range.

`dateFormatWish?: 'YMD' | 'DMY' | 'MDY'` (Vue `date-format-wish`) requests numeric order for the date portion where the backend supports it. Omission follows the presentation locale. It does not change canonical datetime values, timezone interpretation or `presentation.hourCycle`. Native picker/segment limitations belong in backend documentation. Verify both displayed order and typed day/month interpretation when using it.

```vue
<UiField :field="control.field" label="Value"><UiDateTimeInput :binding="control.bindings.dateTimeInput" /></UiField>
```

## Ownership and implementation

The editor projects local or UTC datetime values with the configured timezone. See [temporal control and presentation responsibilities](../../contracts/date-time.md#values-codecs-and-presentation) and [the temporal guide](../../guides/temporal-inputs.md).

See the [datetime field editor guide](../../guides/temporal-inputs.md) for setup and composition.

## Observable verification

Follow the [common temporal acceptance rules](../../contracts/date-time.md#implementation-responsibility-and-acceptance) for drafts, reset, availability, frame engagement and browser geometry. Check zone projection, daylight-saving gaps and overlaps, and equal-boundary policy.

## Stacking

`zOrder?: UiZOrder` requests outward stacking. See [dynamic stacking](../../guides/dynamic-z-order.md) for identity, scope, lifetime, backend rendering obligations and overlap checks.
