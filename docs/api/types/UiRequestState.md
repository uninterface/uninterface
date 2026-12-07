# UiRequestState

The observable state of one field read, exported from `@uninterface/uninterface/state`.

```ts
type UiRequestState<I, R> = Readonly<
  | { status: 'idle' }
  | { status: 'loading'; input: I }
  | { status: 'ready'; input: I; result: R }
  | { status: 'error'; input: I; error: Error }
>
```

Use the full union for a field bound through [latestRequest](UiAtomicSnapshot.md), even when the initial value is idle. A manual replacement can reset its state and retire its request. Only a runner creates authority to publish a result. A failed provider preserves the original Error or wraps another thrown value with its original value as `cause`.
