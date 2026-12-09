# UiUploadContext

The second argument to a [`UiUploadTransport`](UiUploadTransport.md).

## API

### Import

```ts
import type { UiUploadContext } from '@uninterface/uninterface'
```

### Declaration

```ts
import type { UiUploadProgressValue } from '@uninterface/uninterface'

export interface UiUploadContext {
  signal: AbortSignal
  reportProgress(progress: UiUploadProgressValue): void
}
```

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `signal` | `AbortSignal` | Pass to requests so the transport can cooperate with cancellation. |
| `reportProgress` | `(progress:` [`UiUploadProgressValue`](UiUploadProgressValue.md)`) => void` | Reports measured [bytes and total](UiUploadProgressValue.md) for the active task. |

## Usage

This excerpt assumes `context` is the argument supplied to an active transport. Pass
`context.signal` to the request and report progress when the transport can measure it.

```ts
context.reportProgress({ loaded: 512, total: null })
```

The upload controller ignores progress from cancelled or completed tasks. See the
[file workflow guide](../../guides/files.md#retained-file-workflow) for a transport example.
