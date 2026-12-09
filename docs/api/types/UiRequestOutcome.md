# UiRequestOutcome

The outcome of one call to a runner created with [latestRequest](UiAtomicSnapshot.md).

## API

### Import

```ts
import type { UiRequestOutcome } from '@uninterface/uninterface/state'
```

### Declaration

```ts
export type UiRequestOutcome<R> = Readonly<
  | {
      status: 'ready'
      result: R
    }
  | {
      status: 'error'
      error: Error
    }
  | {
      status: 'superseded'
    }
>
```

### Type parameters

| Type parameter | Meaning |
| --- | --- |
| `R` | Result supplied by the request provider. |

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `status` | `"ready" \| "error" \| "superseded"` | Read-only. Distinguishes a completed read, an active failure and a superseded request. |
| `result` | `R` | Read-only. Value produced by the `'ready'` request. |
| `error` | `Error` | Read-only. Normalized error produced by the `'error'` request. |

## Usage

A retired call resolves with `superseded` without waiting for its provider. A ready or error outcome records what that call published. Read the current snapshot for rendering, since another call may have replaced the field before the caller resumes.
