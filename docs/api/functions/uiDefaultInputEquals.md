# uiDefaultInputEquals

Editing-value equality: `uiDefaultInputEquals`

## API

### Import

```ts
import { uiDefaultInputEquals } from '@uninterface/uninterface'
```

### Declaration

```ts
export declare function uiDefaultInputEquals(
  left: unknown,
  right: unknown,
): boolean
```

### Parameters

| Parameter | Type | Meaning |
| --- | --- | --- |
| `left` | `unknown` | First editing value to compare. |
| `right` | `unknown` | Second editing value to compare. |

### Returns

| Return value | Meaning |
| --- | --- |
| `boolean` | The default field dirty-state comparison result. It does not control whether validation or notifications run. |

Draft equality only; never used to skip validation, revisions or notifications.

## Ownership and implementation

Default equality compares primitives, arrays and plain records recursively, Dates by time, URLs by href, and File/Blob values by metadata. It does not read file bytes. Supply field inputEquals when business equality needs different semantics.

See the [editing-value equality guide](../../guides/controls.md) for usage and supported examples. Backends consume resolved view bindings rather than importing a particular business controller.

## Observable verification

Verify equivalent drafts remain clean, changed values become dirty, and cyclic structures terminate.
