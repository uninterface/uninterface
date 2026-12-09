# UiCollectionSortPanelContext

The host supplies a borrowed sorting binding. The view reads current fields, mode, ordered clauses and availability and submits complete sort intent through setSort. It owns neither source execution nor disclosure. Verify no load on mount, synchronization with external changes and single/multiple enforcement. See [collectionSortPanel](../constants/collectionSortPanel.md).

## API

### Import

```ts
import type { UiCollectionSortPanelContext } from '@uninterface/uninterface'
```

### Declaration

```ts
import type { UiCollectionSortBinding } from '@uninterface/uninterface'

export interface UiCollectionSortPanelContext {
  readonly binding: UiCollectionSortBinding
}
```

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `binding` | [`UiCollectionSortBinding`](UiCollectionSortBinding.md) | Read-only. Current sort state and the operation for updating it. |
