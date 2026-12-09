# createUiFilterFieldEditor

Adapts an existing scalar or compound field to a collection filter.

## API

### Import

```ts
import { createUiFilterFieldEditor } from '@uninterface/uninterface'
```

### Declaration

```ts
import type {
  UiFieldControl,
  UiFilterEditorContext,
  UiFilterEditorInstance,
} from '@uninterface/uninterface'
import type { Component } from 'vue'

export declare function createUiFilterFieldEditor<V, D>(
  context: UiFilterEditorContext<V>,
  field: UiFieldControl<V, D>,
  view: Component,
): UiFilterEditorInstance<V>
```

### Type parameters

| Type parameter | Meaning |
| --- | --- |
| `V` | Filter criterion value type. |
| `D` | Editing draft type of the field. |

### Parameters

| Parameter | Type | Meaning |
| --- | --- | --- |
| `context` | [`UiFilterEditorContext`](../types/UiFilterEditorContext.md)`<V>` | Context passed to the filter definition's editor factory. |
| `field` | [`UiFieldControl`](../types/UiFieldControl.md)`<V, D>` | Field initialized from the context's `initialValue`. |
| `view` | `Component` | Vue component that presents the field from the filter editor context. |

### Returns

| Return value | Meaning |
| --- | --- |
| [`UiFilterEditorInstance`](../types/UiFilterEditorInstance.md)`<V>` | A filter editor instance that adapts field validation and updates to the filter lifecycle. |

Create inside a definition's createEditor callback. The field must begin at context.initialValue. The stable Vue view borrows that field; it obtains filter operations/presentation with useUiCollectionFilter. Existing codecs and rules own parsing/validation; the adapter retains the exact validated result without a second parse and shares native blur/choice validation. Actual set/draft notifications call changed; normalization, rule registration and external replacement do not trigger live queries. replace accepts a new field baseline; dispose removes observers and invalidates pending field validation. Additional business resources remain the editor factory's responsibility.

## Observable verification

Verify compound raw drafts, native choice validation, normalization without duplicate requests, accessible errors, synchronization suppression and observer disposal.

See [reusable collection filters](../../guides/collection-filters.md) for ownership, examples and acceptance.
