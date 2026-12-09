# UiNavigationResult

Reports what happened when the driver attempted to navigate.

## API

### Import

```ts
import type { UiNavigationResult } from '@uninterface/uninterface'
```

### Declaration

```ts
export type UiNavigationResult =
  | {
      status: 'completed' | 'unchanged' | 'blocked' | 'cancelled'
    }
  | {
      status: 'failed'
      error: unknown
    }
```

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `status` | `"cancelled" \| "completed" \| "unchanged" \| "blocked" \| "failed"` | Report completion, unchanged location, refusal, cancellation or failure. |
| `error` | `unknown` | Required for `'failed'`. Carries the error reported by the driver. |

Completed and unchanged are successful UI completion. blocked/cancelled/failed retain the confirmed current location. completed includes redirects; read driver.current for the actual destination. Exceptions normalize to failed; stale requests return cancelled.

### Variants

| Variant | Meaning |
| --- | --- |
| `completed` | The driver completed navigation. |
| `unchanged` | The target is already current. |
| `blocked` | The application declined navigation. |
| `cancelled` | The attempt was cancelled or superseded. |
| `failed` | Navigation failed and the result carries the error. |

## Ownership and verification

Check completed, unchanged, blocked, cancelled and failed outcomes. See [navigation ownership and acceptance](../../guides/navigation-menus.md).