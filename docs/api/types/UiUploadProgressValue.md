# UiUploadProgressValue

Byte counts reported by an upload transport.

## API

### Import

```ts
import type { UiUploadProgressValue } from '@uninterface/uninterface'
```

### Declaration

```ts
export interface UiUploadProgressValue {
  loaded: number
  total: number | null
}
```

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `loaded` | `number` | Transferred bytes, finite and nonnegative. |
| `total` | `number \| null` | Total bytes, finite and at least `loaded`. Use `null` when the total is unknown. |

## Usage

Report measured counts through the transport's [context](UiUploadContext.md). This excerpt assumes
`context` is the second argument supplied to the transport.

```ts
context.reportProgress({ loaded: 512, total: 1024 })
```

An invalid report from an active transport throws. The control ignores reports from inactive or
aborted tasks. See [progress presentation](../../guides/progress.md) for how unknown and zero
totals appear during upload.
