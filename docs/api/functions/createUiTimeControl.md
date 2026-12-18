# createUiTimeControl

Creates an owned field and presentation binding for time input.

## API

### Import

```ts
import { createUiTimeControl } from '@uninterface/uninterface'
```

### Declaration

```ts
import type {
  UiLifetimeParticipation,
  UiCodec,
  UiTemporalControl,
  UiTemporalInputBinding,
  UiTemporalOptions,
  UiTemporalValue,
  UiValidationRule,
} from '@uninterface/uninterface'

export declare function createUiTimeControl<T = UiTemporalValue>(
  initial: T,
  options?: UiTemporalOptions & {
    codec?: UiCodec<T, UiTemporalValue>
    rules?: UiValidationRule<T>[]
  } & UiLifetimeParticipation<UiTemporalControl<NoInfer<T>>>,
): UiTemporalControl<T> & {
  bindings: {
    timeInput: UiTemporalInputBinding<T>
  }
}
```

### Type parameters

| Type parameter | Meaning |
| --- | --- |
| `T` | Business value type. Defaults to [`UiTemporalValue`](../types/UiTemporalValue.md). |

### Parameters

| Parameter | Type | Meaning |
| --- | --- | --- |
| `initial` | `T` | Accepted starting value for the editor. |
| `options` | [`UiTemporalOptions`](../types/UiTemporalOptions.md) `& { codec?:` [`UiCodec`](../types/UiCodec.md)`<T,` [`UiTemporalValue`](../types/UiTemporalValue.md)`>; rules?:` [`UiValidationRule`](../types/UiValidationRule.md)`<T>[]; } &` [`UiLifetimeParticipation`](../types/UiLifetimeParticipation.md)`<`[`UiTemporalControl`](../types/UiTemporalControl.md)`<NoInfer<T>>>` | Time interpretation, with optional codec and field rules. |

### Returns

| Return value | Meaning |
| --- | --- |
| [`UiTemporalControl`](../types/UiTemporalControl.md)`<T>` with `bindings.timeInput` | A field-owning temporal control with `bindings.timeInput`. Dispose it with the editing session. |

Pass a [lifetime binding](../types/UiLifetimeBinding.md) to dispose the control
when its activity ends. Optional custom `lifetimePolicy` handlers require a
binding. Inactivity alone preserves the session. [Lifetime contract](../../contracts/lifetime.md#participating-controls)

## Usage

Pass the corresponding input binding to [`UiTimeInput`](../components/UiTimeInput.md). See
[temporal inputs](../../guides/temporal-inputs.md) for single values, intervals and examples.

## Ownership and implementation

The control owns the field, validation and reset baseline. Its business owner ends the session
with `dispose()`. The backend renders the time editor from the binding. See
[createUiTimeCodec](createUiTimeCodec.md) for the default codec and [`UiTemporalOptions`](../types/UiTemporalOptions.md)
for the applicable options.

## Observable verification

Verify that invalid time text remains editable, prevents successful validation and can be
reset to the accepted value.
