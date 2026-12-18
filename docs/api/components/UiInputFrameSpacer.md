# UiInputFrameSpacer

Deprecated. Use [`UiSpacer`](UiSpacer.md#in-an-input-frame) in UiInputFrame.
Replace the import and the component tag to migrate. In Vue development builds,
the first use of `UiInputFrameSpacer` in each app emits a Vue warning.

## API

### Import

```ts
import { UiInputFrameSpacer } from '@uninterface/uninterface'
```

### Props

| Prop | Type | Default | Meaning |
| --- | --- | --- | --- |
| `zOrder` | [`UiZOrder`](../types/UiZOrder.md) | Omitted | Outward stacking identity. [Stacking](../../guides/dynamic-z-order.md) |

### Slots

None.

### Events

None.

### Native listeners

None. This declaration has no native listener target. Attach observations to the rendered host or authored slot content.

### Strategies

None.

## Usage

`UiInputFrameSpacer` remains  and accepts
the same usage inside admitted input-frame content, including declared forwarders.
It requires `input.frame.sizing.v2`. This older name is specific to input frames.

Both names share the frame backend view. Flexible editors grow before any
remaining inline space is assigned to the spacer. It adds no tab stop or
accessible object and never edits or validates the owning field. See the
[input-frame guide](../../guides/input-frames.md) for examples and verification.
