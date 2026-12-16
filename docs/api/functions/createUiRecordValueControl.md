# createUiRecordValueControl

Coordinates named fields as one record value for a parent form.

## API

### Import

```ts
import { createUiRecordValueControl } from '@uninterface/uninterface'
```

### Declaration

```ts
import type {
  UiLifetimeParticipation,
  UiFieldControl,
  UiRecordValueControl,
} from '@uninterface/uninterface'

export declare function createUiRecordValueControl<
  T extends Record<string, any>,
>(
  initialValue: T,
  fields: {
    [K in keyof T]: UiFieldControl<NoInfer<T[K]>, any>
  },
  options?: UiLifetimeParticipation<UiRecordValueControl<NoInfer<T>>>,
): UiRecordValueControl<T>
```

### Type parameters

| Type parameter | Meaning |
| --- | --- |
| `T` | Business record type whose named fields are coordinated. |

### Parameters

| Parameter | Type | Meaning |
| --- | --- | --- |
| `initialValue` | `T` | Accepted record used to establish the starting baseline. |
| `fields` | `{ [K in keyof T]:` [`UiFieldControl`](../types/UiFieldControl.md)`<NoInfer<T[K]>, any>; }` | Named field controls for the record's properties. The initial record determines their value types. |
| `options` | [`UiLifetimeParticipation`](../types/UiLifetimeParticipation.md)`<`[`UiRecordValueControl`](../types/UiRecordValueControl.md)`<NoInfer<T>>>` | Optional lifetime and custom handlers. |

### Returns

| Return value | Meaning |
| --- | --- |
| [`UiRecordValueControl`](../types/UiRecordValueControl.md)`<T>` | A record value control that coordinates those fields as one parent field. |

Pass a [lifetime binding](../types/UiLifetimeBinding.md) to dispose the control
when its activity ends. Optional custom `lifetimePolicy` handlers require a
binding. Inactivity alone preserves the session. [Lifetime contract](../../contracts/lifetime.md#participating-controls)

## Ownership and implementation

The returned [`UiRecordValueControl`](../types/UiRecordValueControl.md) coordinates validation,
reset and baseline adoption through its record-valued field. It borrows the supplied fields
for exclusive participation until `dispose()` releases them. Use their own codecs and rules
for individual values.

## Usage

Use the record-valued field in a larger form or as an editor in an
[editable collection](../../guides/editable-collections.md). The guide shows how a collection
owner creates and releases a record editor for each business item.

## Observable verification

Check that an invalid child prevents acceptance of the record, reset restores the accepted
child values, and the fields can be reused after the record control is disposed.
