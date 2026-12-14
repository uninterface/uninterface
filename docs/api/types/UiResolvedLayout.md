# UiResolvedLayout

Core applies defaults to [`UiLayoutOptions`](UiLayoutOptions.md) and resolves delegated division to `content` or a positional array. Every member is required. It is the geometry-policy portion of the backend's [`UiLayoutViewBinding`](../backend/layout.md#uilayoutviewbinding).

## API

### Import

```ts
import type { UiResolvedLayout } from '@uninterface/uninterface'
```

### Declaration

```ts
import type { UiLayoutDivision, UiDivisionBinding } from '@uninterface/uninterface'

export interface UiResolvedLayout {
  direction: 'horizontal' | 'vertical'
  align: 'start' | 'center' | 'end' | 'stretch' | 'baseline'
  division: Exclude<UiLayoutDivision, UiDivisionBinding>
  width: 'content' | 'full'
  height: 'content' | 'full'
  wrap: boolean
  scroll: 'none' | 'horizontal' | 'vertical' | 'both'
}
```

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `direction` | `'horizontal' \| 'vertical'` | Main axis used to arrange content. |
| `align` | `'start' \| 'center' \| 'end' \| 'stretch' \| 'baseline'` | Alignment of content on the cross axis. |
| `division` | [`UiLayoutDivision`](UiLayoutDivision.md) excluding [`UiDivisionBinding`](UiDivisionBinding.md) | Allocate the main axis between child regions. |
| `width` | `'content' \| 'full'` | Inline-size behavior of the layout. |
| `height` | `'content' \| 'full'` | Choose content height or fill the available block size. |
| `wrap` | `boolean` | Allow content to wrap where the layout supports wrapping. |
| `scroll` | `'none' \| 'horizontal' \| 'vertical' \| 'both'` | Select the internal scroll axis for a bounded layout. |

## Usage

Core produces this validated snapshot. Backend authors implement its meaning and treat it as read-only. Business applications normally supply `UiLayoutOptions` rather than constructing a resolved snapshot. No dimensions in pixels, CSS declarations, child VNodes, or mutable layout state are included. UiLayout's reference specifies each member's behavior and valid combinations; no public resolver function is exported.
