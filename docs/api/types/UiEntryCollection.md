# UiEntryCollection

`UiEntryCollection<P = unknown>` is the readonly observable state from
`UiEntryControl<P>.collection(parentKey?)`.

## API

### Import

```ts
import type { UiEntryCollection } from '@uninterface/uninterface'
```

### Declaration

```ts
import type { UiEntry } from '@uninterface/uninterface'

export interface UiEntryCollection<P = unknown> {
  readonly entries: readonly UiEntry<P>[]
  readonly status: 'idle' | 'loading' | 'ready' | 'refreshing' | 'error'
  readonly error: Error | null
  readonly query: string
}
```

### Type parameters

| Type parameter | Meaning |
| --- | --- |
| `P` | Application payload carried by entries. Defaults to `unknown`. |

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `entries` | `readonly` [`UiEntry`](UiEntry.md)`<P>[]` | Read-only. Last applicable entries. Treat entries and their application-supplied payloads as immutable. |
| `status` | `'idle' \| 'loading' \| 'ready' \| 'refreshing' \| 'error'` | Read-only. `idle`, `loading`, `ready`, `refreshing`, or `error` |
| `error` | `Error \| null` | Read-only. Provider/contract failure, otherwise null |
| `query` | `string` | Read-only. Request query, initially empty |

## Usage

Clear returns the collection to idle with no entries or error while preserving its query. Ready plus an empty array is a successful empty result. Refresh can retain same-query entries; search clears old-query entries. Backends display localized generic failure text rather than exposing arbitrary server error details. Verify loading and failure cannot masquerade as empty success. See the [entry contract](../../contracts/entries.md).
