# createUiAtomicSnapshot

Publish related values together in a custom Vue workflow.
This entry resolves with Vue alone, including in Node.js and Vite. See the
[shipping quote and stock example](../../guides/atomic-state.md).

## API

### Import

```ts
import { createUiAtomicSnapshot } from '@uninterface/uninterface/state'
```

### Declaration

```ts
import type { UiAtomicSnapshot } from '@uninterface/uninterface/state'

export declare function createUiAtomicSnapshot<S extends object>(
  initial: Readonly<S>,
): UiAtomicSnapshot<S>
```

### Type parameters

| Type parameter | Meaning |
| --- | --- |
| `S` | Shape of the state record published together. |

### Parameters

| Parameter | Type | Meaning |
| --- | --- | --- |
| `initial` | `Readonly<S>` | Initial plain data record. The factory stores a shallow frozen copy. |

### Returns

| Return value | Meaning |
| --- | --- |
| [`UiAtomicSnapshot`](../types/UiAtomicSnapshot.md)`<S>` | An owner-controlled snapshot with reactive reads, atomic publication and request coordination. |

The initial value and each replacement must be a plain data record. The factory makes a shallow frozen copy. Treat nested published values as immutable and replace changed containers. An opaque handle such as an abort controller can carry identity, and its side effects have their own lifetime.

The returned [`UiAtomicSnapshot`](../types/UiAtomicSnapshot.md) publishes each transition through one Vue source. Use one `read()` for values that must come from the same version. Give the snapshot the lifetime of the workflow. Reset request fields when its owner ends the workflow.

## Observable verification

A synchronous watcher can read or update the complete state during publication. Check that a held snapshot retains its previous values, a failed updater leaves the state intact, and replacing one request field leaves sibling work current. Test an abort listener that immediately starts another read, and a provider that completes after retirement.
