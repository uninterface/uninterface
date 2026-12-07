# UiCollectionInfinityErrorSlotProps

Import this type from `@uninterface/uninterface`.

`{ error: Error, retry(): Promise<boolean>, canRetry: boolean }` is the scope of `#infinity-error` on UiList, UiTable and UiCollectionView. The error describes the failed append attempt. The guarded retry repeats the failed cursor and query. See [continuation content](../../guides/collection-views.md#infinite-continuation-content).
