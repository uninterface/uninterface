# useUiZOrder

Give a reusable/native composition an outward stacking identity.

## API

### Import

```ts
import { useUiZOrder } from '@uninterface/uninterface'
```

### Declaration

```ts
import type {
  UiZHandle,
  UiZOrder,
  UiZResolved as ZResolved,
  UiZSnapshot as ZSnapshot,
} from '@uninterface/uninterface'
import type { ComputedRef, MaybeRefOrGetter } from 'vue'

export declare function useUiZOrder(
  order?: MaybeRefOrGetter<UiZOrder | undefined>,
): Readonly<{
  handle: UiZHandle
  resolved: ComputedRef<ZResolved | undefined>
  snapshot: ComputedRef<ZSnapshot>
  describe: () => {
    pendingComparisons: number
    logical: ZResolved | undefined
    target: HTMLElement | undefined
    host: HTMLElement | undefined
    mode: 'dialog' | 'css' | 'popover' | undefined
    nativeOpen: boolean
    version: number
  }
}>
```

### Behavior

`ComputedRef` is a Vue type. The signature uses the public names for stacking data types.

### Parameters

| Parameter | Type | Meaning |
| --- | --- | --- |
| `order` | `MaybeRefOrGetter<`[`UiZOrder`](../types/UiZOrder.md) `\| undefined>` | Optional relationship declaration or reactive ref or getter. Omission still supplies participant identity. |

### Returns

| Return value | Meaning |
| --- | --- |
| Readonly participant access shown above | A stable handle, reactive resolution and snapshot, and diagnostics for the composition. |

## Usage

Call during Vue setup. Pass a getter to preserve reactivity for an order supplied by a prop.
Use `handle` as the participant identity, `resolved` and `snapshot` for reactive ordering data,
and `describe()` for diagnostics.

Registration starts before client mount and releases on unmount. The participant retains its
identity under `v-show` and KeepAlive. The composable attaches to the rendered roots without
adding a wrapper.

## Ownership and verification

See the [stacking guide](../../guides/dynamic-z-order.md) for scope, lifetime and examples, and the [shared contract](../../contracts/dynamic-z-order.md) for implementation and verification.
