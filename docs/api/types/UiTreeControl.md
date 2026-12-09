# UiTreeControl

The business-owned hierarchy returned by [createUiTreeControl](../functions/createUiTreeControl.md).
 `T` is the business item type.

## API

### Import

```ts
import type { UiTreeControl } from '@uninterface/uninterface'
```

### Declaration

```ts
import type {
  UiBranchLoadErrorContext,
  UiLoadErrorHandler,
  UiTreeCollection,
  UiTreeNode,
} from '@uninterface/uninterface'

export interface UiTreeControl<T> {
  readonly disposed: boolean
  collection(parentKey?: string): UiTreeCollection<T>
  find(key: string): UiTreeNode<T> | undefined
  describe(key: string): UiTreeNode<T> | undefined
  load(parentKey?: string): Promise<void>
  refresh(parentKey?: string): Promise<void>
  onLoadError(handler: UiLoadErrorHandler<UiBranchLoadErrorContext>): () => void
  dispose(): void
}
```

### Type parameters

| Type parameter | Meaning |
| --- | --- |
| `T` | Business item represented by the source result. |

<a name="observations-and-lookup"></a>

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `collection` | `(parentKey?: string) =>` [`UiTreeCollection`](UiTreeCollection.md)`<T>` | Observable [collection](UiTreeCollection.md) for roots or a known parent's children. |
| `find` | `(key: string) =>` [`UiTreeNode`](UiTreeNode.md)`<T> \| undefined` | Looks up a currently loaded node. |
| `describe` | `(key: string) =>` [`UiTreeNode`](UiTreeNode.md)`<T> \| undefined` | Looks up the last known node, including its label after removal. |
| `disposed` | `boolean` | Read-only. Whether the owner ended the source lifetime. |

| Field | Type | Meaning |
| --- | --- | --- |
| `load` | `(parentKey?: string) => Promise<void>` | Loads an idle collection or joins its pending request. Successful empty collections are cached. |
| `refresh` | `(parentKey?: string) => Promise<void>` | Reloads a provider and retains the last accepted snapshot during loading and failure. Static collections use immutable snapshots. |
| `onLoadError` | `(handler:` [`UiLoadErrorHandler`](UiLoadErrorHandler.md)`<`[`UiBranchLoadErrorContext`](UiBranchLoadErrorContext.md)`>) => () => void` | Subscribes to failed reads and returns an unsubscribe function. See [load failures](#load-failures). |
| `dispose` | `() => void` | Ends the source lifetime, aborts providers and ignores stale results. |

#### Loading and lifetime

Omit the parent key for roots. Use a known branch key for a child collection. A successful parent refresh discards cached descendants whose branch source disappeared or changed. Preserve the loader function identity to retain its cache.

#### Loading and lifetime

Each live branch has a stable readonly collection handle. Once retired, a previously obtained handle retains its last accepted contents with pending work settled. A branch that later uses the same key has its own handle. A successful refresh publishes nodes, lookup definitions and branch retirement together, so synchronous observers can inspect the accepted hierarchy or start a new refresh immediately.

## Load failures

Subscribe with `onLoadError(handler)` and keep the returned unsubscribe function. The handler receives the Error and the typed context for each current failed attempt. If a synchronous status observer starts recovery, the collection may already be loading again when the handler runs. The event still carries the failed attempt's error and branch context. [`UiBranchLoadErrorContext`](UiBranchLoadErrorContext.md)
