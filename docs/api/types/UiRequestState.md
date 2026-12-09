# UiRequestState

The observable state of one field read

## API

### Import

```ts
import type { UiRequestState } from '@uninterface/uninterface/state'
```

### Declaration

```ts
export type UiRequestState<I, R> = Readonly<
  | {
      status: 'idle'
    }
  | {
      status: 'loading'
      input: I
    }
  | {
      status: 'ready'
      input: I
      result: R
    }
  | {
      status: 'error'
      input: I
      error: Error
    }
>
```

### Type parameters

| Type parameter | Meaning |
| --- | --- |
| `I` | Input supplied to the request. |
| `R` | Result supplied by the request provider. |

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `status` | `"idle" \| "loading" \| "ready" \| "error"` | Read-only. Current request phase. |
| `input` | `I` | Read-only. Input snapshot for the active or settled request. Absent in `'idle'`. |
| `result` | `R` | Read-only. Accepted result in `'ready'`. |
| `error` | `Error` | Read-only. Normalized read failure in `'error'`. |

## Usage

Use the full union for a field bound through [latestRequest](UiAtomicSnapshot.md), even when the initial value is idle. A manual replacement can reset its state and retire its request. Only a runner creates authority to publish a result. A failed provider preserves the original Error or wraps another thrown value with its original value as `cause`.
