import { watch } from 'vue'
import type { UiLoadErrorHandler } from '../../loading/load-error'

export function useLoadError<C>(
  source: () =>
    | { onLoadError(handler: UiLoadErrorHandler<C>): () => void }
    | undefined,
  handler: UiLoadErrorHandler<C>,
) {
  watch(
    source,
    (current, _, cleanup) => {
      if (current) cleanup(current.onLoadError(handler))
    },
    { immediate: true, flush: 'sync' },
  )
}
