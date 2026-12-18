# createUiDateControl

Creates an owned field and presentation binding for date-only input.

## API

### Import

```ts
import { createUiDateControl } from '@uninterface/uninterface'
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

export declare function createUiDateControl<T = UiTemporalValue>(
  initial: T,
  options?: UiTemporalOptions & {
    codec?: UiCodec<T, UiTemporalValue>
    rules?: UiValidationRule<T>[]
  } & UiLifetimeParticipation<UiTemporalControl<NoInfer<T>>>,
): UiTemporalControl<T> & {
  bindings: {
    dateInput: UiTemporalInputBinding<T>
  }
}
```

### Type parameters

| Type parameter | Meaning |
| --- | --- |
| `T` | Business value type. Defaults to [`UiTemporalValue`](../types/UiTemporalValue.md). Provide a compatible codec for a different model. |

### Parameters

| Parameter | Type | Meaning |
| --- | --- | --- |
| `initial` | `T` | Accepted starting value for the editor. |
| `options` | [`UiTemporalOptions`](../types/UiTemporalOptions.md) `& { codec?:` [`UiCodec`](../types/UiCodec.md)`<T,` [`UiTemporalValue`](../types/UiTemporalValue.md)`>; rules?:` [`UiValidationRule`](../types/UiValidationRule.md)`<T>[]; } &` [`UiLifetimeParticipation`](../types/UiLifetimeParticipation.md)`<`[`UiTemporalControl`](../types/UiTemporalControl.md)`<NoInfer<T>>>` | Date interpretation and field rules, with an optional custom codec. |

### Returns

| Return value | Meaning |
| --- | --- |
| [`UiTemporalControl`](../types/UiTemporalControl.md)`<T>` with `bindings.dateInput` | A field-owning temporal control with `bindings.dateInput`. Dispose it with the editing session. |

Pass a [lifetime binding](../types/UiLifetimeBinding.md) to dispose the control
when its activity ends. Optional custom `lifetimePolicy` handlers require a
binding. Inactivity alone preserves the session. [Lifetime contract](../../contracts/lifetime.md#participating-controls)

## Usage

Pass the corresponding input binding to [`UiDateInput`](../components/UiDateInput.md). See
[temporal inputs](../../guides/temporal-inputs.md) for single values, intervals and examples.

## Ownership and implementation

The control owns the field, validation and reset baseline. Its business owner ends the session
with `dispose()`. The backend renders the date-only editor from the binding. See
[createUiDateCodec](createUiDateCodec.md) for the default codec and [`UiTemporalOptions`](../types/UiTemporalOptions.md)
for the applicable options.

## Observable verification

Verify that invalid date-only text remains editable, prevents successful validation and can be
reset to the accepted value.
