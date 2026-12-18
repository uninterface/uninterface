# UiNoticeVariant

Selects the surface treatment of a notice.

## API

### Import

```ts
import type { UiNoticeVariant } from '@uninterface/uninterface'
```

### Declaration

```ts
export type UiNoticeVariant = 'filled' | 'outline' | 'soft'
```

### Values

Filled uses a strong color surface with matching foreground; outline emphasizes a border without a tinted fill; soft uses a low-emphasis tinted surface. Soft does not promise a particular border treatment. Omission selects the backend's less-solid default and is not an alias for an explicit variant.

| Value | Meaning |
| --- | --- |
| `'filled'` | Use a filled surface. |
| `'outline'` | Give the surface a visible outline. |
| `'soft'` | Use a subdued tinted surface. |

## Usage

Core validates the vocabulary. Backends fulfill it through native variants or documented theme-token adaptations; exact colors, borders and typography remain backend-owned. See [`UiNotice`](../components/UiNotice.md) and the [feedback guide](../../guides/feedback-and-details.md) for mappings, ownership and examples.

Verify all three requests, omission, light/dark modes, all supported colors, retained content/focus and rejection of unsupported variant strings. Browser inspection is required for actual paint and geometry.
