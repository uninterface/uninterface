# createUiFormControl

Creates an editing session over named fields. The business owns the fields, cross-field rules,
persistence and session lifetime.

## API

### Import

```ts
import { createUiFormControl } from '@uninterface/uninterface'
```

### Declaration

```ts
import type {
  UiFieldControl,
  UiFormControl,
  UiValidationRule,
} from '@uninterface/uninterface'

type Fields<T> = {
  [K in keyof T]: UiFieldControl<T[K], any>
}

export declare function createUiFormControl<T extends Record<string, any>>(
  fields: Fields<T>,
  options?: {
    rules?: UiValidationRule<T>[]
    acceptOnSave?: boolean
  },
): UiFormControl<T>
```

### Type parameters

| Type parameter | Meaning |
| --- | --- |
| `T` | Object type of the submitted model. The field map preserves its keys and value types. |

### Parameters

| Parameter | Type | Meaning |
| --- | --- | --- |
| `fields` | `{ [K in keyof T]:` [`UiFieldControl`](../types/UiFieldControl.md)`<T[K], any> }` | Named field controls. Supply the complete set at creation. Each field may have a different draft type. |
| `options` | `{ rules?:` [`UiValidationRule`](../types/UiValidationRule.md)`<T>[]; acceptOnSave?: boolean; }` | Whole-form rules and successful-save baseline policy. Rules run after field validation passes and default to none. `acceptOnSave` defaults to `false`. |

### Returns

| Return value | Meaning |
| --- | --- |
| [`UiFormControl`](../types/UiFormControl.md)`<T>` | A form control with the inferred model, its field map, typed submission and stable action bindings. |

See [`UiFormControl`](../types/UiFormControl.md) for validation, submission, reset and its [action bindings](../types/UiFormControl.md#observations).

## Usage

This TypeScript example saves to memory and disposes the session when the task ends. A Vue
component can supply a real save callback and tie cleanup to its owning scope.

```ts
import { createUiFieldControl, createUiFormControl } from '@uninterface/uninterface'

const form = createUiFormControl({ name: createUiFieldControl('Ada') }, { acceptOnSave: true })
const savedNames: string[] = []
try {
  await form.submit(async ({ name }) => {
    savedNames.push(name)
  })
} finally {
  form.dispose()
}
```

After a successful submission, `savedNames` contains `'Ada'`. See the
[record editor example](../../examples/README.md#edit-a-record) for validation, retry and reset
in Vue.

## Ownership and implementation

Each supplied field can participate in one undisposed form at a time. Construction rejects
duplicate identities, including reactive proxies of the same field control,
and fields already claimed by another form. It checks all candidates before
installing claims and releases any effects or claims acquired if construction
fails.

Core coordinates validation, submission and field participation. The application
supplies the save callback. Multiple views may borrow the same session, including
a rendered [UiForm](../components/UiForm.md) for native actions and invalid-input
focus. Use separate field controls for independent edits of the same business
record.

The actual business owner calls `dispose()` when the session ends. See
[reliable owner cleanup](../../guides/business-components.md#reliable-owner-cleanup)
for choosing the boundary and [form disposal](../types/UiFormControl.md#form-lifetime-and-disposal)
for its effects on fields, pending work and locks.

## Observable verification

Try to construct a form with a duplicate field or a field claimed by another
form. Verify that construction fails and the other unclaimed fields can still
join a new form. See the [returned control](../types/UiFormControl.md#submission-and-lifetime)
for validation, submission and cleanup.
