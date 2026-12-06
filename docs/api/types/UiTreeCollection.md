# UiTreeCollection

A readonly, observable snapshot of a root or direct-child collection. `nodes` holds the last accepted list of [UiTreeNode](UiTreeNode.md) objects. `loaded` indicates whether the collection has accepted data, including a successful empty result. `status` is `idle`, `loading`, `ready`, `refreshing`, or `error`. `error` is the latest failure as an `Error`, or `null` when there is no failure. Pending refresh and failure retain previously loaded children.
