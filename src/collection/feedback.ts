import type { UiMessages } from '../i18n/messages'
import type { UiEmptyCause } from '../presentation/empty'

/** Per-view wording; application localization supplies omitted keys. */
export type UiCollectionMessages = Partial<
  Pick<UiMessages, 'listAppending' | 'listComplete'>
>

/** Content context for infinity-loading and infinity-complete. */
export interface UiCollectionInfinitySlotProps {
  message: string
  /** Accepted accumulated records, not the source's overall total. */
  loadedCount: number
}

export interface UiCollectionEmptySlotProps {
  cause: UiEmptyCause
}

/** Failed continuation context; recovery repeats the failed cursor and query. */
export interface UiCollectionInfinityErrorSlotProps {
  error: Error
  retry(): Promise<boolean>
  canRetry: boolean
}
