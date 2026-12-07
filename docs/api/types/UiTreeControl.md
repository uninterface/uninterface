# UiTreeControl

The business-owned hierarchy returned by [createUiTreeControl](../functions/createUiTreeControl.md).

| Member | Meaning |
|---|---|
| `collection(parentKey?)` | Observable [UiTreeCollection](UiTreeCollection.md) for roots or a known parent's children. |
| `find(key)` | Finds a currently loaded node. |
| `describe(key)` | Returns the last known node, including its label after removal. |
| `load(parentKey?)` | Loads an idle collection or joins its pending request. Successful empty collections are cached. |
| `refresh(parentKey?)` | Reloads a provider, retaining the last accepted snapshot while pending and on failure. Static collections are supplied as immutable snapshots. |
| `onLoadError(handler: UiLoadErrorHandler<UiBranchLoadErrorContext>): () => void` | Subscribe to current failed reads. |
| `dispose()`, `disposed` | End the source lifetime, abort providers and ignore stale results. |

Omit the parent key for roots. Use a known branch key for a child collection. A successful parent refresh discards cached descendants whose branch source disappeared or changed. Preserve the loader function identity to retain its cache.

Each live branch has a stable readonly collection handle. Once retired, a previously obtained handle retains its last accepted contents with pending work settled. A branch that later uses the same key has its own handle. A successful refresh publishes nodes, lookup definitions and branch retirement together, so synchronous observers can inspect the accepted hierarchy or start a new refresh immediately.

## Load failures

Subscribe with `onLoadError(handler)` and keep the returned unsubscribe function. The handler receives the Error and the typed context for each current failed attempt. If a synchronous status observer starts recovery, the collection may already be loading again when the handler runs. The event still carries the failed attempt's error and branch context. [UiBranchLoadErrorContext](UiBranchLoadErrorContext.md)
