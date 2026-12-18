# UiContentProps

Used by [`UiContent`](../components/UiContent.md)'s ordinary content-hosting props.

## API

### Import

```ts
import type { UiContentProps } from '@uninterface/uninterface'
```

### Declaration

```ts
export interface UiContentProps {
  inset?: 'default' | 'compact' | 'spacious' | 'none'
  height?: 'content' | 'full'
  scroll?: 'none' | 'horizontal' | 'vertical' | 'both'
  'aria-label'?: string
}
```

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `inset` | `'default' \| 'compact' \| 'spacious' \| 'none'` | Optional. Inner spacing treatment. Defaults to `'default'` and uses backend spacing. |
| `height` | `'content' \| 'full'` | Optional. Block-size behavior. Defaults to `'content'`. |
| `scroll` | `'none' \| 'horizontal' \| 'vertical' \| 'both'` | Optional. Scroll axis. Defaults to `'none'`. Vertical scrolling requires bounded full height. |
| `aria-label` | `string` | Required when scrolling is enabled. Names the scrollable content. |

## Usage

Defaults are backend insets, content height and no scrolling. Use compact for a smaller, positive inset on all sides, spacious for a larger inset and none for a flush host. Unsupported inset values are rejected. Vertical/both scrolling needs full height and a definite parent allocation. Any scrolling needs a nonempty aria-label. Width fills the available allocation. The business composition owns bounds and naming. Core validates combinations, and the backend owns inset geometry, scrolling and focus clearance.

Use individual props or a typed computed object with v-bind. Changes preserve the mounted content tree. Verify scroll naming, retained drafts, bounded geometry and visible focus as described in [scrolling content](../../guides/scrolling-content.md).
