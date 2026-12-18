# UiCollectionInfinityErrorSlotProps

`{ error: Error, retry(): Promise<boolean>, canRetry: boolean }` is the scope of `#infinity-error` on [`UiList`](../components/UiList.md), [`UiTable`](../components/UiTable.md) and [`UiCollectionView`](../components/UiCollectionView.md). The error describes the failed append attempt. The guarded retry repeats the failed cursor and query. See [continuation content](../../guides/collection-views.md#infinite-continuation-content).

## API

### Import

```ts
import type { UiCollectionInfinityErrorSlotProps } from '@uninterface/uninterface'
```

### Declaration

```ts
export interface UiCollectionInfinityErrorSlotProps {
  error: Error
  retry(): Promise<boolean>
  canRetry: boolean
}
```

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `error` | `Error` | Failure from the current append request. |
| `retry` | `() => Promise<boolean>` | Retry the failed continuation and report whether it succeeds. |
| `canRetry` | `boolean` | Whether the current append failure can be retried. |
