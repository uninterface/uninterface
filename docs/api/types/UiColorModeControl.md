# UiColorModeControl

Application-owned UI state, obtained through `app.ui.colorMode` or `useUiColorMode()`. Business components do not reconstruct its native styling integration.

## API

### Import

```ts
import type { UiColorModeControl } from '@uninterface/uninterface/theme'
```

### Declaration

```ts
import type {
  UiColorMode,
  UiColorModePreference,
} from '@uninterface/uninterface/theme'
import type { ComputedRef } from 'vue'

export interface UiColorModeControl {
  readonly state: ComputedRef<{
    readonly preference: UiColorModePreference | null
    readonly resolved: UiColorMode
    readonly inherited: boolean
  }>
  setPreference(preference: UiColorModePreference): void
}
```

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `state` | `ComputedRef<{ readonly preference:` [`UiColorModePreference`](UiColorModePreference.md) `\| null; readonly resolved:` [`UiColorMode`](UiColorMode.md)`; readonly inherited: boolean; }>` | Read-only. Reactive preference, resolved mode and inheritance state. |
| `setPreference` | `(preference:` [`UiColorModePreference`](UiColorModePreference.md)`) => void` | Apply a new preference through the control's configured policy. |

## Usage

- `state`: readonly computed ref containing `preference:` [`UiColorModePreference`](UiColorModePreference.md) `| null`, `resolved:` [`UiColorMode`](UiColorMode.md), and `inherited: boolean`. Inherited controls expose no locally owned preference (`null`).
- `setPreference(value:` [`UiColorModePreference`](UiColorModePreference.md)`): void` synchronously changes the owning policy and resolved native selector. Rejects invalid values, inherited-control writes, or writes after disposal. Vue renders and host mutation observers settle on their ordinary update cycles.

Lifecycle belongs to `createUiApplication`: unmount releases listeners and restores owned document settings. `app.ui.dispose()` handles abandoned, unmounted applications. Neither mode changes nor disposal resets business data. See [color mode](../../guides/color-mode.md).
