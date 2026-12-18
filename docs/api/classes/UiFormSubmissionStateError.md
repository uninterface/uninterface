# UiFormSubmissionStateError

Reports that a form control cannot start a submission or accept its completion. Applications normally encounter this error as a rejection from `submit()`.

## API

### Import

```ts
import { UiFormSubmissionStateError } from '@uninterface/uninterface'
```

### Declaration

```ts
export declare class UiFormSubmissionStateError extends Error {
  readonly reason: 'pending' | 'obsolete' | 'disposed'
  constructor(reason: 'pending' | 'obsolete' | 'disposed', options?: ErrorOptions)
}
```

### Constructor

| Parameter | Type | Meaning |
| --- | --- | --- |
| `reason` | [`UiFormSubmissionStateError`](UiFormSubmissionStateError.md)`['reason']` | Required. State of the submission when the control rejects it. |
| `options` | `ErrorOptions` | Optional. Pass `cause` to retain the original exception. |

### Properties

| Property | Type | Meaning |
| --- | --- | --- |
| `reason` | `'pending' \| 'obsolete' \| 'disposed'` | Read-only. Identifies which submission state prevented the attempt from proceeding. |

| Reason | Meaning |
|---|---|
| `pending` | Another submission already owns this control. This attempt does not validate or invoke the callback, change feedback, or release the active attempt's locks. |
| `obsolete` | Validation or a dispatched callback completed against an obsolete snapshot. Its result cannot authorize a save, publish feedback, or establish a baseline. |
| `disposed` | The control was disposed before the request or while work was pending. No new callback is dispatched after disposal and no late feedback/baseline is accepted. |

### Inherited behavior

The class extends `Error`, sets `name` to `'UiFormSubmissionStateError'`, and supplies a diagnostic `message` based on the reason. If an obsolete callback rejects, the state error retains that rejection as `cause`. Use the reason to choose any localized feedback.

## Usage

An obsolete or disposed attempt may already have dispatched the business operation. Rejection does not cancel a request or undo external effects. A current callback failure propagates unchanged.

```ts
import { UiFormSubmissionStateError } from '@uninterface/uninterface'

try {
  const saved = await form.submit(saveCustomer)
  openCustomer(saved.id)
} catch (error) {
  if (error instanceof UiFormSubmissionStateError) return
  // Apply application handling for public or unexpected failures.
  throw error
}
```

## Ownership and implementation

Core owns lifecycle checks and lock cleanup. Core-generated lifecycle rejections do not replace an active attempt's feedback or mark fields invalid. [`UiForm`](../components/UiForm.md) consumes them at its native-event boundary; programmatic callers must await or handle rejection. Backends do not interpret them. Public validation and business failures use [UiFormSubmissionError](UiFormSubmissionError.md).

## Observable verification

Verify that a duplicate rejects with `pending` while the first attempt remains locked, an obsolete success leaves the newer baseline in place, a late rejection retains its cause without publishing field issues, and disposal blocks new calls and suppresses late feedback.
