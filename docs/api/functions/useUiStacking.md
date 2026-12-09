# useUiStacking

Access app-local stacking integration.

## API

### Import

```ts
import { useUiStacking } from '@uninterface/uninterface'
```

### Declaration

```ts
import type {
  UiZHandle,
  UiZReference,
  UiZResolved as ZResolved,
  UiZSnapshot as ZSnapshot,
} from '@uninterface/uninterface'
import type { ComputedRef } from 'vue'

export declare function useUiStacking(): Readonly<{
  resolve: (reference: UiZReference) => UiZHandle | undefined
  describe: (reference: UiZReference) =>
    | {
        pendingComparisons: number
        logical: ZResolved | undefined
        target: HTMLElement | undefined
        host: HTMLElement | undefined
        mode: 'dialog' | 'css' | 'popover' | undefined
        nativeOpen: boolean
        version: number
      }
    | undefined
  fromElement: (element: Element) => UiZHandle | undefined
  registerLayer: (
    name: string,
    relationship: {
      above?: readonly string[]
      below?: readonly string[]
    },
  ) => void
  snapshot: ComputedRef<ZSnapshot>
}>
```

### Behavior

`ComputedRef` is a Vue type. The signature uses the public names for stacking data types.

### Returns

| Return value | Meaning |
| --- | --- |
| Readonly stacking facade shown above | The current application's stacking diagnostics and registration facade. |

Call during setup. `resolve(reference)` returns a registered handle; `describe(reference)` returns logical/physical diagnostics and a pending-comparison count. `fromElement(element)` finds an existing physical ancestor registration. `registerLayer(name, {above?, below?})` installs an application-lifetime extension relative to known layer names. Duplicate/contradictory definitions fail. Readonly computed `snapshot` exposes diagnostics. It does not infer business relationships from arbitrary DOM or share domains across apps.

## Ownership and verification

Core owns application-local resolution and layer registration. Verify that resolving a
registered participant returns its handle and that conflicting layer declarations fail. See
[dynamic stacking](../../guides/dynamic-z-order.md) and the [stacking contract](../../contracts/dynamic-z-order.md).
