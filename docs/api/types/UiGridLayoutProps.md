# UiGridLayoutProps

The optional `inline` prop selects the shared [inline wrapper mode](../components/UiLayout.md#inline-layouts).

## API

### Import

```ts
import type { UiGridLayoutProps } from '@uninterface/uninterface'
```

### Declaration

```ts
import type { UiLayoutProps } from '@uninterface/uninterface'

export interface UiGridLayoutProps
  extends Pick<
    UiLayoutProps,
    'height' | 'scroll' | 'inline' | 'aria-label' | 'zOrder' | 'zParts'
  > {
  columns: number
}
```

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `columns` | `number` | Number of grid columns. Supply a positive safe integer. |
| `height` | `"content" \| "full"` | Optional. Choose content height or fill the available block size. |
| `scroll` | `"vertical" \| "none" \| "horizontal" \| "both"` | Optional. Select the internal scroll axis for a bounded layout. |
| `inline` | `boolean` | Optional. Render an inline host where the composition needs one. |
| `aria-label` | `string` | Optional. Accessible name. Required for scrollable content. |

## Usage

Reactive properties for [`UiGridLayout`](../components/UiGridLayout.md).

Inherited [`UiLayoutProps`](UiLayoutProps.md) provide extent/scroll naming and optional `zOrder`/`zParts`; see [`UiZLayoutProps`](UiZLayoutProps.md) for stacking responsibilities.

`columns` is required and must be a positive safe integer. The layout always fills its offered width. Height defaults to content; scrolling defaults to none. Scrolling requires a nonempty accessible name and vertical/both scrolling also requires full height in a bounded parent.

A business layout control can expose these values as `bindings.gridLayout` for `v-bind`; the grid has no knowledge of that producer or responsive context. Core validates and arranges children; backend presentation supplies peer spacing. A reactive column change must preserve surviving keyed child state. See the component reference for exact placement, slots, overflow and acceptance obligations.

See [`UiZLayoutProps`](UiZLayoutProps.md) for the shared fields.
