# UiLayoutDivision

Policy for the arrangement axis of [`UiLayout`](../components/UiLayout.md#space-division-and-ordering).

## API

### Import

```ts
import type { UiLayoutDivision } from '@uninterface/uninterface'
```

### Declaration

```ts
import type { UiDivisionValue, UiDivisionBinding } from '@uninterface/uninterface'

export type UiLayoutDivision =
  | 'content'
  | 'preferred'
  | 'equal'
  | readonly UiDivisionValue[]
  | UiDivisionBinding
```

### Values

| Value | Meaning |
| --- | --- |
| `'content'` | Default adaptive sizing for all participants. |
| `'preferred'` | Reserve each participant's preferred size. Plan for overflow. |
| `'equal'` | Divide the full arrangement axis evenly after spacing. |
| Readonly array of [`UiDivisionValue`](UiDivisionValue.md) | One entry per participating child in source order. |
| [`UiDivisionBinding`](UiDivisionBinding.md) | Resolve current keyed allocations on each render. |

Only horizontal `content` or a binding resolving entirely to `content` supports wrapping. Positional arrays always require wrapping off.
