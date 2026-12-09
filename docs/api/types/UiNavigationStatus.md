# UiNavigationStatus

Describes whether metadata for the confirmed location is available.

## API

### Import

```ts
import type { UiNavigationStatus } from '@uninterface/uninterface'
```

### Declaration

```ts
export type UiNavigationStatus =
  | 'idle'
  | 'loading'
  | 'ready'
  | 'missing'
  | 'error'
```

### Values

The current key remains observable in every state.

| Value | Meaning |
| --- | --- |
| `'idle'` | There is no confirmed key. |
| `'loading'` | Navigation metadata is being resolved. |
| `'ready'` | A path or custom breadcrumb trail has resolved. |
| `'missing'` | No path to the confirmed location was found. |
| `'error'` | Loading or validation failed. |

## Ownership and verification

Verify that metadata status changes preserve the confirmed location key. See [navigation ownership and acceptance](../../guides/navigation-menus.md).