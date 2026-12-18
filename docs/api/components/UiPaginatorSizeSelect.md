# UiPaginatorSizeSelect

An independent page-size selector borrowing an existing [`UiPaginatorBinding`](../types/UiPaginatorBinding.md).

## API

### Import

```ts
import { UiPaginatorSizeSelect } from '@uninterface/uninterface'
```

### Props

| Prop | Type | Default | Meaning |
| --- | --- | --- | --- |
| `binding` | [`UiPaginatorBinding`](../types/UiPaginatorBinding.md)`<any, string>` | Required | Required paginator binding; the session owns choices and requests |
| `ariaLabel` | `string` | Localized page-size name | Optional accessible-label override; defaults to localized “Items per page” |
| `zOrder` | [`UiZOrder`](../types/UiZOrder.md) | Omitted | Outward stacking identity. [Stacking](../../guides/dynamic-z-order.md) |

### Slots

None.

### Events

None.

### Native listeners

| Listener or mode | Target | Behavior |
| --- | --- | --- |
| Supported DOM observations | Native picker or composite trigger | Use the paginator binding for page-size requests and results. The native picker or composite trigger owns its focus and keyboard behavior. |

### Strategies

None.

## Usage

```vue
<UiPaginatorSizeSelect :binding="orders.bindings.paginator!" />
```

It needs no [`UiPaginator`](UiPaginator.md), [`UiField`](UiField.md) or [`UiForm`](UiForm.md) ancestor. Place it using an application layout. Options are the binding's supported numeric `pageSizes`, displayed using localized labels such as `10 / page`. The selected value reflects requested size; choosing a different supported size invokes the existing session operation once, restarting at the initial position. Native page navigation continues to describe accepted results while that request is pending.

Core supplies options, localization and live guards. The backend supplies its native selector, actual accessible naming and normal disabled/busy behavior. Pending requests, unavailable size changes and empty choice sets disable selection. Mount/remount and locale changes never load data; unmount never disposes the session. There is no second writable pagination model.

The selector accepts one supported size. Attributes such as `clearable`, `multiple` and `return-object` do not add clearing, multiple selection or an object-valued selection model.

Required capability: `paginator.size-select.v1`. Its ordinary control-surface height must match or be similar to UiPaginator buttons and UiPaginatorJumper; use the backend's native size/density facilities. Verify placement outside navigation, numeric value mapping, localized options, synchronized multiple borrowers, one reset/read per selection, live disabled guards and no lifecycle reads. Browser geometry acceptance is separate from DOM behavior.

## Stacking

`zOrder?: UiZOrder` requests outward stacking. See [dynamic stacking](../../guides/dynamic-z-order.md) for identity, scope, lifetime, backend rendering obligations and overlap checks.
