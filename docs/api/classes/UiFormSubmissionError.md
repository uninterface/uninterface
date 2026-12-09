# UiFormSubmissionError

Reports a user-facing validation or save failure, with optional issues for named fields. The application maps its API responses to this shape.

## API

### Import

```ts
import { UiFormSubmissionError } from '@uninterface/uninterface'
```

### Declaration

```ts
import type { UiMessageDescriptor } from '@uninterface/uninterface/i18n'

export declare class UiFormSubmissionError extends Error {
  readonly stage: 'validate' | 'submit'
  readonly fields: Readonly<Record<string, readonly (string | UiMessageDescriptor)[]>>
  constructor(options: {
    stage: 'validate' | 'submit'
    message: string
    fields?: Readonly<Record<string, readonly (string | UiMessageDescriptor)[]>>
    cause?: unknown
  })
}
```

<a name="constructor-and-properties"></a>

### Constructor

| Parameter | Type | Meaning |
| --- | --- | --- |
| `options` | `ConstructorParameters<typeof` [`UiFormSubmissionError`](UiFormSubmissionError.md)`>[0]` | Required. Supply the failure stage and public message, with any field issues and diagnostic cause. |

| Field | Type | Meaning |
| --- | --- | --- |
| `stage` | `'validate' \| 'submit'` | Required. Use `'validate'` for checks before the submit callback runs and `'submit'` for failures from the callback, including server validation. |
| `message` | `string` | Required. Safe public text. Pass an empty string when there is no general message. The application chooses any fallback. |
| `fields` | `Readonly<Record<string, readonly (string \|` [`UiMessageDescriptor`](../types/UiMessageDescriptor.md)`)[]>>` | Optional. Issues keyed by the exact names in the form control's field collection. Defaults to an empty mapping. |
| `cause` | `unknown` | Optional. Original diagnostic cause. |

### Properties

| Property | Type | Meaning |
| --- | --- | --- |
| `stage` | `'validate' \| 'submit'` | Read-only. The phase supplied at construction. Both phases can carry field issues or general feedback. |
| `fields` | `Readonly<Record<string, readonly (string \|` [`UiMessageDescriptor`](../types/UiMessageDescriptor.md)`)[]>>` | Read-only. The mapping and its issue arrays are copied and frozen at construction. |

### Inherited behavior

The class extends `Error` and sets `name` to `'UiFormSubmissionError'`. Use `message` for public feedback and keep `cause` and stack information for diagnostics.

## Usage

Throw this error from the save callback to attach a server validation issue to a form field. In this example, `originalError` is the caught server error.

```ts
import { UiFormSubmissionError } from '@uninterface/uninterface'

throw new UiFormSubmissionError({
  stage: 'submit',
  message: 'Please correct the highlighted fields.',
  fields: { email: ['This email address is already registered.'] },
  cause: originalError,
})
```

Map API paths to literal field collection keys at the application boundary. Only recognized keys with nonempty issue arrays mark fields invalid. Unknown keys stay attached to the error for application inspection. Supply a general message when the application needs to explain a failure with unknown keys. Field issues can use [`UiMessageDescriptor`](../types/UiMessageDescriptor.md) for reactive localization.

## Form handling and ownership

[`UiFormControl.submit()`](../types/UiFormControl.md#submission-and-lifetime) catches this error, retains it in `state.error`, exposes its general message through `state.failure`, and distributes the first issue of each recognized field to its existing feedback. All additional issues remain available on `error.fields`. Recognized nonempty field issues mark the form invalid, allowing UiForm's existing invalid-focus behavior. General-only failures do not invent field invalidity. The control then rejects with the same error instance, after restoring availability. UiForm handles that rejection for native submit events; programmatic callers use `try`/`catch`.

Ordinary invalid codec/rule results do not need to throw. At the submission boundary the form rejects with a `validate`-stage error retained in `state.error`, with an empty message and the current field issues. Whole-form rule messages remain in `state.issues`. The outcome remains `invalid`. An exception from a codec, rule or submission callback produces outcome `failed`, regardless of stage. Direct field/form validation keeps its existing result/rejection contract.

Editing a field clears its distributed issue and refreshes local validation; reset, acceptance and revalidation also replace its feedback. Form edits, reset, the next submission, or a new standalone form validation clear the retained submission error. An unchanged field's issue remains until that field is rechecked or reset. Results from obsolete or disposed submissions cannot publish field errors or accept a baseline; those attempts reject with [UiFormSubmissionStateError](UiFormSubmissionStateError.md).

Current unexpected exceptions are retained as-is in `state.error` and propagated unchanged to the programmatic caller, use generic localized failure feedback, and do not automatically mark fields invalid. Do not display their raw messages or causes as public feedback.

Core owns catch/distribution and lifecycle protection. Backends use existing field invalidity and descriptions; they do not interpret API responses. UiForm renders no general result feedback. The business composition chooses delivery from control state; see [application-owned results](../components/UiForm.md#application-owned-results).

## Observable verification

- A submit-stage server validation error retains its public message and displays the recognized field's first issue, prevents baseline adoption, and retains the full error and cause.
- A general service failure leaves valid fields unmarked and allows a retry after pending ends.
- Editing, rechecking and reset replace obsolete issues; late failures after a changed snapshot or disposal cannot overwrite current state.
- Local invalid results prevent the save callback and expose a validate-stage error without requiring rules to throw.
