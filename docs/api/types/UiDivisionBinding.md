# UiDivisionBinding

Opaque read-only parent binding from [`UiDivisionControl`](UiDivisionControl.md).

## API

### Import

```ts
import type { UiDivisionBinding } from '@uninterface/uninterface'
```

### Declaration

Equivalent public type with private metadata omitted.

```ts
import type { UiDivisionControl } from '@uninterface/uninterface'

export type UiDivisionBinding = UiDivisionControl['bindings']['division']
```

### Fields

No public fields. Pass `:division="panes.bindings.division"` to [`UiLayout`](../components/UiLayout.md). It resolves each [item binding](UiDivisionItemBinding.md) from this control. Unbound children receive `content`. A binding from another owner or a repeated participating allocation key throws. Backends receive only the [resolved allocation](UiResolvedLayout.md).
