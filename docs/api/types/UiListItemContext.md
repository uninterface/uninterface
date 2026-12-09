# UiListItemContext

Controller-backed interaction for one stable key  as `UiListItemContext<T>`.

## API

### Import

```ts
import type { UiListItemContext } from '@uninterface/uninterface'
```

### Declaration

```ts
import type { UiButtonBinding, UiListKey } from '@uninterface/uninterface'

export interface UiListItemContext<T> {
  readonly key: UiListKey
  readonly item: T | undefined
  readonly current?: boolean
  readonly selected: boolean
  readonly selectable: boolean
  readonly disabled: boolean
  readonly pending: boolean
  readonly error: unknown | null
  readonly bindings: {
    readonly removeButton?: UiButtonBinding
    readonly activateButton?: UiButtonBinding
  }
  requestSelected(selected: boolean): void
}
```

### Type parameters

| Type parameter | Meaning |
| --- | --- |
| `T` | Business record represented by the collection. |

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `key` | [`UiListKey`](UiListKey.md) | Read-only. Stable identity; never a view index |
| `item` | `T \| undefined` | Read-only. Current accepted record, absent while unloaded or removed |
| `current` | `boolean` | Optional. Read-only. This item's key is the owner's confirmed current key. The standard control supplies a boolean. Custom producers may omit it. |
| `selected` | `boolean` | Read-only. Whether this key belongs to the retained selection. |
| `selectable` | `boolean` | Read-only. Whether this item can participate in selection. |
| `disabled` | `boolean` | Read-only. Session/item restriction, disposal or no currently accepted record |
| `pending` | `boolean` | Read-only. Whether an item operation is pending for this key. |
| `error` | `unknown \| null` | Read-only. Failure of the current operation on this item, when present. |
| `bindings.removeButton` | [`UiButtonBinding`](UiButtonBinding.md) | [`UiButtonBinding`](UiButtonBinding.md) when removal is configured |
| `bindings.activateButton` | [`UiButtonBinding`](UiButtonBinding.md) | Independent action binding when activation is configured |
| `requestSelected` | `(selected: boolean) => void` | Guarded selection request; does not activate or remove |
| `bindings` | `{ readonly removeButton?:` [`UiButtonBinding`](UiButtonBinding.md)`; readonly activateButton?:` [`UiButtonBinding`](UiButtonBinding.md)`; }` | Read-only. Item-specific view actions supplied by the list session. |

## Usage

Contexts are cached by identity during the live session and resolve the newest same-key item. Buttons use `type: 'button'`. Loading belongs to the action being performed; all same-key controller actions are disabled while it is pending. Errors retain the item and permit an explicit action retry when restrictions allow it. Buttons can be invoked as detached callbacks and must guard availability before any rerender.

Within UiList, descendant components can read the same context through
[useUiListItemState](../functions/useUiListItemState.md). Current and
checkbox selection are independent observations.

An item-level restriction does not imply disabling arbitrary business content, links or independent editors inside its slot. Selection/removal/activation remain distinct operations. A removed/unloaded item's action cannot target another row by its former position. Keys must not be recycled for unrelated entities within the session.

Views present bindings and errors without independently inferring promise state or calling persistence. Verify live permissions, duplicate removal, pending action isolation, canonical replacements, removal of selected identity and inert disposed actions. See [actions](../../guides/lists.md#keep-selection-and-item-actions-separate).
