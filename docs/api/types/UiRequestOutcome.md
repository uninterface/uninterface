# UiRequestOutcome

The outcome of one call to a runner created with [latestRequest](UiAtomicSnapshot.md). Import the type from `@uninterface/uninterface/state`.

```ts
type UiRequestOutcome<R> = Readonly<
  | { status: 'ready'; result: R }
  | { status: 'error'; error: Error }
  | { status: 'superseded' }
>
```

A retired call resolves with `superseded` without waiting for its provider. A ready or error outcome records what that call published. Read the current snapshot for rendering, since another call may have replaced the field before the caller resumes.
