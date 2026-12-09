# UiEntrySource

`UiEntrySource<P = unknown>` is a supplied `readonly UiEntry<P>[]`, or
`(request: { signal: AbortSignal; query: string }) => readonly UiEntry<P>[] | Promise<readonly UiEntry<P>[]>`.

## API

### Import

```ts
import type { UiEntrySource } from '@uninterface/uninterface'
```

### Declaration

```ts
import type { UiEntry } from '@uninterface/uninterface'

export type UiEntrySource<P = unknown> =
  | readonly UiEntry<P>[]
  | ((request: {
      signal: AbortSignal
      query: string
    }) => readonly UiEntry<P>[] | Promise<readonly UiEntry<P>[]>)
```

### Type parameters

| Type parameter | Meaning |
| --- | --- |
| `P` | Application payload carried by entries. Defaults to `unknown`. |

### Variants

| Variant | Meaning |
| --- | --- |
| Array | An existing list of entries. The controller can read the array without starting provider work. |
| Provider | A synchronous or asynchronous function. It receives the current query and an abort signal. |

## Usage

Use the same source form for a root collection or submenu. The control calls providers; a backend never fetches independently. Providers may use `signal` with fetch and interpret query text according to business rules. No network, pagination or sorting protocol is implied. Arrays represent supplied results; explicit refresh rereads a source.

Provider exceptions are recoverable load failures. Invalid returned entries are contract errors that reject loading. Controls must ignore obsolete results even when cancellation is ignored. Verify out-of-order requests, successful empty results, failures and retries. See the [entry contract](../../contracts/entries.md).
