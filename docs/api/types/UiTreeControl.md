# UiTreeControl

The business-owned hierarchy returned by [createUiTreeControl](../functions/createUiTreeControl.md).

| Member | Meaning |
|---|---|
| `collection(parentKey?)` | Observable [UiTreeCollection](UiTreeCollection.md) for roots or a known parent's children. |
| `find(key)` | Finds a currently loaded node. |
| `describe(key)` | Returns the last known node, including its label after removal. |
| `load(parentKey?)` | Loads an idle collection or joins its pending request. Successful empty collections are cached. |
| `refresh(parentKey?)` | Reloads a provider, retaining the last accepted snapshot while pending and on failure. Static collections are supplied as immutable snapshots. |
| `dispose()`, `disposed` | End the source lifetime, abort providers and ignore stale results. |

Omit the parent key for roots. Use a known branch key for a child collection. A successful parent refresh discards cached descendants whose branch source disappeared or changed. Preserve the loader function identity to retain its cache.
