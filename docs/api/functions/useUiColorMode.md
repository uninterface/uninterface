# useUiColorMode

Reads the current application's light or dark appearance and its preference policy. Call during Vue setup.

## API

### Import

```ts
import { useUiColorMode } from '@uninterface/uninterface'
```

### Declaration

```ts
import type { UiColorModeControl } from '@uninterface/uninterface/theme'

export declare function useUiColorMode(): UiColorModeControl
```

### Returns

| Return value | Meaning |
| --- | --- |
| [`UiColorModeControl`](../types/UiColorModeControl.md) | The current application's color mode control. It exposes the effective mode and, for an owning application, preference changes. |

This provides the application's reactive appearance control installed by `createUiApplication`. It renders nothing and supplies no styling classes to business components. Read `state.value.resolved` for `light` or `dark`; call `setPreference('light' | 'dark' | 'system')` on an owning application. An inherited control is read-only by policy and rejects changes.

Throws if the selected backend has no color-mode integration or application setup is absent. Require `theme.color-mode.v1` when appearance switching is essential; optional demonstrations may inspect capabilities before using this function.

## Observable verification

Check changing the owning preference preserves input drafts, selected values, component identity and focus while native descendants and open overlays follow the new mode. See [color mode](../../guides/color-mode.md).
