# UiTooltipTrigger

Supplemental descriptions: `UiTooltipTrigger`

## API

### Import

```ts
import type { UiTooltipTrigger } from '@uninterface/uninterface'
```

### Declaration

```ts
export type UiTooltipTrigger = 'hover' | 'focus' | 'click'
```

### Values

| Value | Meaning |
| --- | --- |
| `'hover'` | Pointer hover triggers the tooltip. |
| `'focus'` | Focus triggers the tooltip. |
| `'click'` | Activation triggers the tooltip. |

## Ownership and implementation

Triggers request supplemental descriptions through a single real host.

See [supplemental descriptions](../../guides/navigation-and-tooltips.md).

## Observable verification

Check the requested focus/hover triggers, Escape dismissal and preservation of host activation and existing descriptions.
