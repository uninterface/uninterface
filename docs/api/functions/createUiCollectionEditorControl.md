# createUiCollectionEditorControl

Creates a [`UiCollectionEditorControl`](../types/UiCollectionEditorControl.md) connecting an existing editable value to local collection views and immediate Add/Remove actions.

## API

### Import

```ts
import { createUiCollectionEditorControl } from '@uninterface/uninterface'
```

### Declaration

```ts
import type {
  UiCollectionEditorControl,
  UiCollectionEditorOptions,
  UiListValueEditor,
} from '@uninterface/uninterface'

export declare function createUiCollectionEditorControl<
  T,
  E extends UiListValueEditor<T>,
  F = Record<string, unknown>,
  S extends string = string,
>(
  options: UiCollectionEditorOptions<T, E, F, S>,
): UiCollectionEditorControl<T, E, F, S>
```

### Type parameters

| Type parameter | Meaning |
| --- | --- |
| `T` | Business record type. |
| `E` | Editor type owned by each editable row. |
| `F` | Filter data shape. Defaults to `Record<string, unknown>`. |
| `S` | Allowed sort key type. Defaults to `string`. |

### Parameters

| Parameter | Type | Meaning |
| --- | --- | --- |
| `options` | [`UiCollectionEditorOptions`](../types/UiCollectionEditorOptions.md)`<T, E, F, S>` | Editable value, new-record factory and optional collection settings. |

### Returns

| Return value | Meaning |
| --- | --- |
| [`UiCollectionEditorControl`](../types/UiCollectionEditorControl.md)`<T, E, F, S>` | An editor control with its own list projection and action bindings. Dispose it before the borrowed value. |

## Usage

In the owner’s setup, supply the existing editable value, a new-item factory and any availability policy.

```ts
const editor = createUiCollectionEditorControl({
  value: lines,
  createItem: createEmptyLine,
  disabled: () => form.state.pending,
})
```

The generic parameters are `T`, `E extends UiListValueEditor<T>`, `F = Record<string, unknown>` and `S extends string = string`. Options are [`UiCollectionEditorOptions`](../types/UiCollectionEditorOptions.md). The factory borrows the value and owns its list projection, action state and subscriptions. It initializes the local projection once; mounting a borrowing view does not issue reads. It does not validate the initial data, create a native form or persist rows.

The business owner disposes this control before its borrowed value. Keep it in the business component/session, independently of borrowing-view lifetime. See [collection editing](../../guides/collection-editors.md) for complete setup, responsibilities and rationale.

## Observable verification

Verify initial projection without checks, boundary-time updates without a rendered loading mask, single activation, independent restrictions, retained raw drafts and cleanup without disposing the borrowed value. Errors retain accepted membership/baselines under the existing staged-value contract.
