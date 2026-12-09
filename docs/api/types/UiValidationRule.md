# UiValidationRule

A rule checks an already parsed value and returns `null` when acceptable, or a nonempty, human-readable issue when invalid.

## API

### Import

```ts
import type { UiValidationRule } from '@uninterface/uninterface'
```

### Declaration

```ts
import type { UiMessageDescriptor } from '@uninterface/uninterface/i18n'

export type UiValidationRule<T> = (
  value: T,
) =>
  | string
  | UiMessageDescriptor
  | null
  | Promise<string | UiMessageDescriptor | null>
```

### Type parameters

| Type parameter | Meaning |
| --- | --- |
| `T` | Parsed value that the rule checks. |

### Parameters

| Parameter | Type | Meaning |
| --- | --- | --- |
| `value` | `T` | Parsed business value to validate. |

### Returns

| Return value | Meaning |
| --- | --- |
| `string \|` [`UiMessageDescriptor`](UiMessageDescriptor.md) `\| null \| Promise<string \|` [`UiMessageDescriptor`](UiMessageDescriptor.md) `\| null>` | Return a public issue string or message descriptor, or `null` for success. A promise supplies the same outcome asynchronously. |

## Usage

```ts
const positive: UiValidationRule<number> = value => value > 0 ? null : 'Use an amount greater than zero.'
```

Rules supplied to `createUiFieldControl` check that field's business value in order, stopping at the first issue. Rules supplied to `createUiFormControl` receive the complete parsed model only after all fields pass, and all form-level issues are collected. A rule may return immediately or resolve asynchronously, including after an external check. It must tolerate repeated evaluation. It must not modify the draft, trigger persistence, or depend on a backend's validation conventions.

Business code owns rule meaning and translated text. Core controls execution and feedback timing. Backend implementations display the resulting feedback with the correct associations. Thrown exceptions or rejected promises mean validation could not complete; return an issue for ordinary invalid user input. Core awaits rules and rejects obsolete results. Automatic cross-field dependency scheduling, debouncing, caching, and request cancellation are not implemented. Field rules receive copies of the parsed value; form rules receive copies of the same validated model snapshot.

Acceptance: field failures block form-level rules; a relationship rule can reject an otherwise valid model; rules never dispatch save themselves.

For an asynchronous service-check example and error handling, see [asynchronous validation](../../guides/validation.md).

See [validation issue translation](../../contracts/form.md#asynchronous-validation) for literal messages and reactive translation.