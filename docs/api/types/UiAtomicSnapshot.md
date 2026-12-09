# UiAtomicSnapshot

The state owner returned by [createUiAtomicSnapshot](../functions/createUiAtomicSnapshot.md).

## API

### Import

```ts
import type { UiAtomicSnapshot } from '@uninterface/uninterface/state'
```

### Declaration

```ts
import type {
  UiRequestOutcome,
  UiRequestState,
} from '@uninterface/uninterface/state'

type RequestInput<F> = Extract<
  F,
  {
    status: 'loading'
    input: unknown
  }
>['input']

type RequestResult<F> = Extract<
  F,
  {
    status: 'ready'
    result: unknown
  }
>['result']

type RequestField<S> = {
  [K in Extract<keyof S, string>]-?: S[K] extends UiRequestState<
    RequestInput<S[K]>,
    RequestResult<S[K]>
  >
    ? UiRequestState<RequestInput<S[K]>, RequestResult<S[K]>> extends S[K]
      ? K
      : never
    : never
}[Extract<keyof S, string>]

type SingleField<K, All = K> = K extends All
  ? [All] extends [K]
    ? K
    : never
  : never

export interface UiAtomicSnapshot<S extends object> {
  read(): Readonly<S>
  commit(
    update: (current: Readonly<S>) => Readonly<S> | undefined,
    afterCommit?: (previous: Readonly<S>, committed: Readonly<S>) => void,
  ): boolean
  latestRequest<K extends RequestField<S> & keyof S>(
    field: K & SingleField<K>,
    provider: (
      input: RequestInput<S[NoInfer<K>]>,
      context: {
        readonly signal: AbortSignal
      },
    ) =>
      | RequestResult<S[NoInfer<K>]>
      | PromiseLike<RequestResult<S[NoInfer<K>]>>,
  ): (
    input: RequestInput<S[K]>,
  ) => Promise<UiRequestOutcome<RequestResult<S[K]>>>
}
```

### Type parameters

| Type parameter | Meaning |
| --- | --- |
| `S` | Source sort-key vocabulary. Constrained to `object`. |

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `read` | `() => Readonly<S>` | Tracks one Vue source and returns the same frozen record until the next publication. |
| `commit` | `(update: (current: Readonly<S>) => Readonly<S> \| undefined, afterCommit?: (previous: Readonly<S>, committed: Readonly<S>) => void) => boolean` | Calls the synchronous updater with the current record. Return a replacement to publish, or return the same record or `undefined` to skip publication. |
| `latestRequest` | `<K extends RequestField<S> & keyof S>(field: K & SingleField<K>, provider: (input: RequestInput<S[NoInfer<K>]>, context: { readonly signal: AbortSignal; }) => RequestResult<S[NoInfer<K>]> \| PromiseLike<RequestResult<S[NoInfer<K>]>>) => (input: RequestInput<S[K]>) => Promise<`[`UiRequestOutcome`](UiRequestOutcome.md)`<RequestResult<S[K]>>>` | Binds a provider to a required top-level string field typed as a full [`UiRequestState`](UiRequestState.md). Returns a runner that accepts that field's input and resolves with its [`UiRequestOutcome`](UiRequestOutcome.md). The provider receives `(input, { signal })` and returns a result or a promise-like result. |

## Usage

Bind each runner to one concrete field key. Narrow a variable whose type is a union of keys before binding so TypeScript can check the provider and runner against that field's input and result types.

The updater must prepare its replacement without effects. A thrown updater leaves publication and retirement untouched. Recursive commits during preparation and async updaters are invalid. A synchronous observer can publish a newer record once Vue has received the new state. A successful `commit` still returns `true` when reentry published another version.

`afterCommit(previous, committed)` runs once after publication, including when an observer throws. Reentrant transitions can run their effects first. Act on captured resources and recheck current authority before starting more work. An observer or effect fault can propagate to the caller after the state has been installed.

Runners for one field share supersession. Keep the exact field object in an unrelated commit to preserve its request. Replace the field to retire its request and abort its signal after publication. A synchronous provider can publish its outcome in the same turn. A late result or rejection from a retired provider has no effect. Request runners report observer faults separately from the outcome. Use a domain control or your own committed transitions for joining, accumulation, serialized persistence and other owner-specific policies.
