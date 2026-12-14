# UiDivisionItemBinding

Opaque spread binding returned by [`UiDivisionControl.bindings.item`](UiDivisionControl.md).

## API

### Import

```ts
import type { UiDivisionItemBinding } from '@uninterface/uninterface'
```

### Declaration

Equivalent public type with private metadata omitted.

```ts
import type { UiDivisionControl } from '@uninterface/uninterface'

export type UiDivisionItemBinding = ReturnType<UiDivisionControl['bindings']['item']>
```

### Fields

No public fields. Use `v-bind="panes.bindings.item('results', 1)"` once on the direct participant of a [UiLayout](../components/UiLayout.md) using the same [parent binding](UiDivisionBinding.md). A component with several roots still occupies one allocation. A separator has no allocation.

Core consumes the private metadata before forwarding the child. Keep Vue keys, refs, listeners, slots and other attributes on that child. Do not write `data-uninterface-internal-*` attributes. Vue can overwrite an earlier spread before the layout sees it, so conflicting spreads cannot reliably be diagnosed. A nested descendant or a child outside UiLayout has no consuming layout. Such placement is unsupported even if the child silently ignores the binding.
