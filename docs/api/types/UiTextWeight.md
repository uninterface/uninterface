# UiTextWeight

Used by [uiTextStyle](../functions/uiTextStyle.md).

## API

### Import

```ts
import type { UiTextWeight } from '@uninterface/uninterface'
```

### Declaration

```ts
export type UiTextWeight = 0 | 1 | 2
```

### Values

| Value | Meaning |
| --- | --- |
| `0` | Regular text weight. |
| `1` | Semibold text weight. |
| `2` | Bold text weight. |

## Usage

Three ordered weights for regular, semibold and bold text. The backend theme
Chooses concrete weights, taking available font faces into account.
