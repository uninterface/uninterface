# UiCollectionEmptySlotProps

`{ cause: UiEmptyCause }` is the scope of `#empty` on [`UiList`](../components/UiList.md), [`UiTable`](../components/UiTable.md) and [`UiCollectionView`](../components/UiCollectionView.md). The cause describes zero accepted records, a successful no-match query or a failed main read. See [`UiEmptyCause`](UiEmptyCause.md).

## API

### Import

```ts
import type { UiCollectionEmptySlotProps } from '@uninterface/uninterface'
```

### Declaration

```ts
import type { UiEmptyCause } from '@uninterface/uninterface'

export interface UiCollectionEmptySlotProps {
  cause: UiEmptyCause
}
```

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `cause` | [`UiEmptyCause`](UiEmptyCause.md) | Reason for the empty result, used to select the explanation or next action. |
