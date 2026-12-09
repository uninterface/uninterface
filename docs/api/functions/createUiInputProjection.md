# createUiInputProjection

Defines a named string-property editing target for one field-owned structured draft. Define it once inside a reusable business component.

## API

### Import

```ts
import { createUiInputProjection } from '@uninterface/uninterface'
```

### Declaration

```ts
import type {
  UiFieldControl,
  UiInputProjection,
} from '@uninterface/uninterface'
import type { MaybeRefOrGetter } from 'vue'

export declare function createUiInputProjection<
  T,
  D extends object,
  K extends Extract<
    {
      [P in keyof D]-?: D[P] extends string ? P : never
    }[keyof D],
    string
  >,
>(
  field: MaybeRefOrGetter<UiFieldControl<T, D>>,
  key: K,
  options: {
    label: MaybeRefOrGetter<string>
    invalid?: () => boolean
  },
): UiInputProjection
```

### Type parameters

| Type parameter | Meaning |
| --- | --- |
| `T` | Business value type owned by the field. |
| `D` | Structured editing draft type. |
| `K` | String key of a string-valued property in the draft. |

### Parameters

| Parameter | Type | Meaning |
| --- | --- | --- |
| `field` | `MaybeRefOrGetter<`[`UiFieldControl`](../types/UiFieldControl.md)`<T, D>>` | Owning field control or a ref or getter that resolves it. |
| `key` | `K` | String property edited through the projection. |
| `options` | `{ label: MaybeRefOrGetter<string>; invalid?: () => boolean; }` | Required text label and optional invalid-state predicate for attributing owner feedback. |

### Returns

| Return value | Meaning |
| --- | --- |
| [`UiInputProjection`](../types/UiInputProjection.md) | An immutable projection referencing one property of the existing draft. |

`field` accepts a UiFieldControl or a Vue ref/getter of it. `key` must be a nonempty string key whose draft property is a string; TypeScript rejects numeric/unknown properties. `label` is a string or reactive ref/getter. Optional `invalid(): boolean` attributes an existing owner failure for focus; omission attributes it to this editor. The immutable result exposes `key` and reactive `label`, not a second draft owner.

Pass the result to `UiTextInput :projection` inside a UiInputFrame belonging to the same grouped UiField (`group`). Its editor is named by the projection. Updating copies the current whole draft and changes only this property through field.set; incomplete text and sibling changes are retained. There is no separate parse/validate/reset/lifetime. Target changes require a keyed editor remount. Foreign/forged projections and non-string runtime drafts fail explicitly.

Core owns projection coordination; backend views receive the selected string and ordinary bindings, never inspect field properties. Verify type rejection, sibling preservation during rapid edits, zero/empty strings, external updates, field locks, stale validation invalidation and reset to the owner baseline.

See [shared input frames](../../guides/input-frames.md) for supported compositions and complete examples.
