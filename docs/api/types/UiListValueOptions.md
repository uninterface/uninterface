# UiListValueOptions

Options for [createUiListValueControl](../functions/createUiListValueControl.md)

## API

### Import

```ts
import type { UiListValueOptions } from '@uninterface/uninterface'
```

### Declaration

```ts
import type { UiListKey, UiListValueEditor } from '@uninterface/uninterface'

import type { UiLifetimeParticipation, UiListValueControl } from '@uninterface/uninterface'

export type UiListValueOptions<T, E extends UiListValueEditor<T>> = UiLifetimeParticipation<UiListValueControl<NoInfer<T>, NoInfer<E>>> & {
  initialValue: readonly T[]
  itemKey(item: T): UiListKey
  createEditor(item: T): E
  projection?: 'change' | 'validate'
}
```

### Type parameters

| Type parameter | Meaning |
| --- | --- |
| `T` | Business record represented by the collection. |
| `E` | Editor or editor binding used by the composition. Constrained to [`UiListValueEditor`](UiListValueEditor.md)`<T>`. |

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `initialValue` | `readonly T[]` | Initial complete collection used for the accepted baseline. |
| `itemKey` | `(item: T) =>` [`UiListKey`](UiListKey.md) | Extract stable, unique identity for each item. |
| `createEditor` | `(item: T) => E` | Return a fresh, exclusively owned record editor. Do not persist here. |
| `projection` | `'change' \| 'validate'` | Optional. Refresh typed rows on edits (default), or after explicit child validation. |
| `lifetime` | [`UiLifetimeBinding`](UiLifetimeBinding.md) | Read-only. Optional binding for automatic disposal. |
| `lifetimePolicy` | [`UiLifetimeParticipation`](UiLifetimeParticipation.md) policy | Read-only. Optional custom callbacks. Requires a binding. |

## Usage

Initial values are copied. Keys must be unique nonempty strings or finite numbers; string and number identities remain distinct. Key extraction and synchronous editor construction must not mutate existing session state. Each editor has exclusive record-field ownership and a nonthrowing disposer. Construction may reject malformed business input; preparation cleans up already-created candidates without publishing partial membership.

The options define one session, not a reactive replacement policy. Consumers of a business component provide initial data and operations; the component builds these internal options. A deliberate keyed remount starts a new session. Verify duplicates, reused fields, construction failure and independent collection owners. See [editable collections](../../guides/editable-collections.md).

`projection` selects when the typed row projection is refreshed. `change` (default) inspects edited rows automatically, without publishing child feedback, and inspects initial rows. `validate` starts from supplied typed initial values and inspects a row after explicit validation of its field or a descendant composed through `createUiRecordValueControl`. Standard text editors request this validation on blur. Draft edits only invalidate snapshots and mark `state.stale`; they do not parse/check a row. A completed failed boundary preserves the previous value and marks the row invalid. The row inspection may run its parsers, rules and checks; it does not publish additional child feedback.

To avoid all automatic checks during typing, also create scalar fields with `revalidateOn: 'validate'`. Projection selection does not change a child's own feedback policy. The collection's aggregate field defers change-time revalidation under `projection: 'validate'`. Form validation/submission still checks the complete raw collection in one coordinated pass, including hidden/unblurred children. Explicit `field.read()` deliberately checks fresh drafts regardless of projection timing. See [editable collections](../../guides/editable-collections.md#validation-boundaries).
