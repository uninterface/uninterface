# createUiFieldControl

Creates a control for one editable business value, its draft, parsing, validation feedback and
dirty state.  Use it by itself or supply it to
[createUiFormControl](createUiFormControl.md) to participate in a form.

## API

### Import

```ts
import { createUiFieldControl } from '@uninterface/uninterface'
```

### Declaration

```ts
import type {
  UiCodec,
  UiFieldControl,
  UiFieldControlOptions,
  UiValidationRule,
} from '@uninterface/uninterface'

export declare function createUiFieldControl<T, D = T>(
  initial: T,
  codec?: UiCodec<T, D>,
  rules?: UiValidationRule<T>[],
  options?: UiFieldControlOptions<D>,
): UiFieldControl<T, D>
```

### Type parameters

| Type parameter | Meaning |
| --- | --- |
| `T` | Accepted business value type. |
| `D` | Editing draft type. Defaults to `T`. |

### Parameters

| Parameter | Type | Meaning |
| --- | --- | --- |
| `initial` | `T` | Initial value used to establish the accepted baseline. |
| `codec` | [`UiCodec`](../types/UiCodec.md)`<T, D>` | Conversion between business value and draft. Omission uses identity conversion. |
| `rules` | [`UiValidationRule`](../types/UiValidationRule.md)`<T>[]` | Rules applied to parsed values, in the supplied order. Omission supplies no rules. |
| `options` | [`UiFieldControlOptions`](../types/UiFieldControlOptions.md)`<D>` | Draft equality and revalidation timing. |

### Returns

| Return value | Meaning |
| --- | --- |
| [`UiFieldControl`](../types/UiFieldControl.md)`<T, D>` | A field control for editing, parsing, validation and baseline operations. |

`initial` supplies the initial business value. `codec` defaults to identity parsing/formatting, so `D` must equal `T` when it is omitted. `rules` defaults to an empty array and is evaluated in supplied order. The first parse/rule/composite-check issue wins. Explicit validation formats successfully parsed input before checking rules, while automatic checks during editing, when enabled, preserve raw input. The result is a [`UiFieldControl`](../types/UiFieldControl.md); see that page for every operation and state property.

The fourth argument accepts [`UiFieldControlOptions`](../types/UiFieldControlOptions.md). Set
`revalidateOn: 'validate'` to defer checked-field feedback refresh until explicit validation.
Omission retains change-time feedback. Text blur and form submission remain validation boundaries.
See [validation timing](../../guides/validation.md#validation-timing).

## Usage

This example validates and reads a name using an identity codec.

```ts
import { createUiFieldControl } from '@uninterface/uninterface'
const name = createUiFieldControl('', undefined, [value => value.trim() ? null : 'Name is required.'])
await name.set('Ada')
await name.validate() // true
await name.read() // { ok: true, value: 'Ada' }
```

## Ownership and implementation

Initial formatting and updates are copied to avoid modifying the supplied original. Arrays and plain records are copied recursively; Date and URL values are copied by value. Immutable browser File/Blob objects retain their identity, including inside descriptors. Vue proxies are unwrapped while copying supported values. Other object types use structured cloning, which does not guarantee preservation of arbitrary class behavior; unsupported cloning or formatting throws. Both the draft and parsed business value must meet these copying requirements. Default dirty comparison uses [uiDefaultInputEquals](uiDefaultInputEquals.md); supply `inputEquals` when business equality differs, including when file metadata alone is insufficient.

Business code owns initial values, codec, rules, and lifetime. Uninterface owns draft state and validation execution; backends only read render bindings and report input. No rendering or backend configuration is required to create a field. Codec parsing, rules and registered checks may return promises. Formatting remains synchronous. They must not edit the validated draft or baseline or persist data and may be evaluated repeatedly; core owns scheduling and stale-result protection. See [asynchronous validation](../../guides/validation.md).

## Observable verification

Verify that editing leaves the original untouched, parse errors preserve raw input and reading keeps
existing feedback. Check that reset restores the baseline and the control ignores disabled edits.
See the [record editor example](../../examples/README.md#edit-a-record).
