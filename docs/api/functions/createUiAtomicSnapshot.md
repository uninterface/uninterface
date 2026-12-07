# createUiAtomicSnapshot

Import `createUiAtomicSnapshot` from `@uninterface/uninterface/state` to own related values in a custom Vue workflow. The distributed package resolves this entry with Vue alone, including in Node.js and Vite. See the [checkout example](../../guides/atomic-state.md).

```ts
function createUiAtomicSnapshot<S extends object>(
  initial: Readonly<S>,
): UiAtomicSnapshot<S>
```

The initial value and each replacement must be a plain data record. The factory makes a shallow frozen copy. Treat nested published values as immutable and replace changed containers. An opaque handle such as an abort controller can carry identity, and its side effects have their own lifetime.

The returned [UiAtomicSnapshot](../types/UiAtomicSnapshot.md) publishes each transition through one Vue source. Use one `read()` for values that must come from the same version. Give the snapshot the lifetime of the workflow. Reset request fields when its owner ends the workflow.

## Observable verification

A synchronous watcher can read or update the complete state during publication. Check that a held snapshot retains its previous values, a failed updater leaves the state intact, and replacing one request field leaves sibling work current. Test an abort listener that immediately starts another read, and a provider that completes after retirement.
