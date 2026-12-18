# UiPreviewRegion

A visibly framed, read-only field control for preview content.  UiField owns the label, help and validation feedback; UiPreviewRegion supplies the control surface and allocation. UiImagePreview or another read-only renderer supplies the content.

## API

### Import

```ts
import { UiPreviewRegion } from '@uninterface/uninterface'
```

### Props

| Prop | Type | Default | Meaning |
| --- | --- | --- | --- |
| `extent` | `'compact' \| 'regular' \| 'large'` | `regular` | Backend-owned preview-area allocation |
| `disabled` | `boolean` | `false` | Additional disabled presentation; field/control restrictions also apply |
| `zOrder` | [`UiZOrder`](../types/UiZOrder.md) | Omitted | Outward stacking identity. [Stacking](../../guides/dynamic-z-order.md) |

### Slots

| Slot | Slot props | Use and fallback |
| --- | --- | --- |
| `default` | None | Business preview content inside the region boundary. |

### Events

None.

### Native listeners

| Listener or mode | Target | Behavior |
| --- | --- | --- |
| Supported DOM observations | Named group surface | Ordinary bubbling DOM events can be observed on the named group surface. Use authored descendants for element-specific behavior. |

### Strategies

| Strategy | Logical target | Effect and precedence |
| --- | --- | --- |
| [`uiControlSize`](../strategies/uiControlSize.md) | `preview-region` | The backend resolves supported sizes and uses its default when no eligible request applies. Labels and feedback follow the owning [`UiField`](UiField.md#strategies). |

## Usage

Use inside a grouped UiField. Group semantics accommodate arbitrary preview content without pretending it is an editable text input or a native labelable input. There is no public label prop: field presentation strategies govern the UiField label. The default slot supplies one read-only preview surface. No events, model, editable mode or exposed handle.

```vue
<UiField :field="attachment" label="Preview" group>
  <UiPreviewRegion>
    <UiImagePreview v-if="attachment.state.input" :file="attachment.state.input" />
  </UiPreviewRegion>
</UiField>
```

The region fills its allocated width and supplies a definite preview height. Compact, regular and large select progressively larger areas; exact dimensions belong to the backend. Empty, loading, successful and failed content keep the frame and allocation. Empty content adds no placeholder, hint or status text.

The viewport centers its content and clips overflow. Renderers must fit the allocation; this is not a scrolling layout or an editable composition. Image previews use these bounds without consumer CSS or pixel dimensions. The control boundary belongs to the region, never to the image renderer. It follows ordinary backend field styling: a full outline is not mandatory where a native filled surface and bottom border define the control. Group semantics do not request a visual group box.

## Ownership and implementation

The region consumes the nearest UiField context, including its accessible name, description associations, disabled and validation states. It is always read-only: no acquisition, replacement, removal, value writes or validation triggers. It creates no second state owner. A preview may observe the same control as an editable field elsewhere; rendering another view does not register another form participant.

UiField owns labels and feedback, including supported presentation strategies. Backends use a named group for preview content and do not put unsupported aria-readonly or aria-required on that role. The content is intrinsically noneditable; no fake textbox or contenteditable element is introduced. The region adds no tab stop. UiField retains its existing invalid-group feedback focus behavior. The renderer owns its accessible alternative text and must contain read-only content.

Backends implement UiPreviewRegionViewProps and declare preview.region.v1. The backend supplies its ordinary input surface and field-label treatment, including a filled surface with a bottom border where appropriate. Native single-line input widgets cannot host arbitrary preview content, so their frame facilities are adapted without creating inputs. Frame sizing, disabled/failure treatment and feedback follow the backend's existing field integration. Label/extent updates preserve renderer identity.

[`UiUploadRegion`](UiUploadRegion.md) continues to own its internal optional preview and action arrangement. This component does not define a collection UI. See the [files guide](../../guides/files.md), [`UiField`](UiField.md) and [`UiImagePreview`](UiImagePreview.md).

## Observable verification

Verify field-derived naming, hidden labels, descriptions, disabled and invalid states, feedback suppression, empty allocation and child identity with arbitrary preview content. In a file form, select and clear a file, submit an invalid form and reset the draft. Check that the acquisition editor retains ownership of selection and focus and that discarded preview URLs are released. In a browser, inspect the visible control frame, borderless image content and stable bounds through empty, image and failure states.

## Stacking

`zOrder?: UiZOrder` requests outward stacking. See [dynamic stacking](../../guides/dynamic-z-order.md) for identity, scope, lifetime, backend rendering obligations and overlap checks.
