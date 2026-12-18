# UiDrawerMode

Required by [`UiDrawer`](../components/UiDrawer.md).

## API

### Import

```ts
import type { UiDrawerMode } from '@uninterface/uninterface'
```

### Declaration

```ts
export type UiDrawerMode = 'modal' | 'panel' | 'docked'
```

### Values

| Value | Meaning |
| --- | --- |
| `'modal'` | Run a guarded modal interaction. |
| `'panel'` | Show an edge panel with persistent expansion state. |
| `'docked'` | Share inline allocation with the associated drawer content. |

## Usage

Modal uses a guarded run/session owner and blocks the background. Panel uses retained expansion and overlays usable background content. Docked uses the same expansion owner and reserves space through UiDrawerLayout. Resizing is available in every mode. Panel ↔ docked changes preserve child identity and owner state; crossing the modal ownership boundary requires a keyed remount. Core validates ownership and backend capability; the backend fulfills the selected space and interaction relationship. Verify retention and background use independently from modal guarding.
