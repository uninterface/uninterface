# UiDivisionControl

Owns overrides for keyed children of [`UiLayout`](../components/UiLayout.md). Created by [createUiDivisionControl](../functions/createUiDivisionControl.md).

## API

### Import

```ts
import type { UiDivisionControl } from '@uninterface/uninterface'
```

### Declaration

```ts
import type { UiDivisionBinding, UiDivisionItemBinding, UiDivisionValue } from '@uninterface/uninterface'

export interface UiDivisionControl {
  readonly bindings: {
    readonly division: UiDivisionBinding
    item(key: string, fallback?: UiDivisionValue): UiDivisionItemBinding
  }
  set(key: string, value: UiDivisionValue): void
  reset(key: string): void
  resetAll(): void
  dispose(): void
}
```

### Members

| Member | Type or return | Meaning |
| --- | --- | --- |
| `bindings.division` | [`UiDivisionBinding`](UiDivisionBinding.md) | Pass as the parent's `:division` value. |
| `bindings.item(key, fallback?)` | [`UiDivisionItemBinding`](UiDivisionItemBinding.md) | Spread onto one participating direct child. Declaring a fallback during render leaves overrides intact. |
| `set(key, value)` | `void` | Override this key even before mount or while absent. |
| `reset(key)` | `void` | Reveal the latest local fallback. A missing override is harmless. Reset permanently removed keys before reuse. |
| `resetAll()` | `void` | Clear every override. |
| `dispose()` | `void` | Clear retained state and invalidate commands, new declarations and further layout consumption. Repeated disposal is safe. |

### Parameters

| Parameter | Type | Meaning |
| --- | --- | --- |
| `key` | `string` | Required nonblank allocation identity, unique among participating items in each layout. Vue's `:key` controls instance identity separately. |
| `fallback` | [`UiDivisionValue`](UiDivisionValue.md) | Optional local value, default `'content'`. Re-evaluate reactive fallbacks in the template. |
| `value` | [`UiDivisionValue`](UiDivisionValue.md) | Required override. |

Invalid keys and values throw immediately. The layout validates the effective result on each render. For example, reset a numeric override when switching to content height vertically. Changing the fallback alone leaves the override in force.
