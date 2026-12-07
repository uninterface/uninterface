import { getCurrentScope, onScopeDispose, shallowRef, toRaw } from 'vue'
import type { UiLoadErrorHandler } from '../loading/load-error'
import type { UiTextSource } from '../text/source'
import { feedbackTargets } from './driver'
import type {
  UiFloatingFeedbackHandle,
  UiFloatingFeedbackTarget,
} from './floating-types'
import { createUiFeedbackRoute } from './routing'

export interface UiLoadErrorFeedbackOptions<
  C,
  K extends 'toast' | 'notification',
> {
  target: UiFloatingFeedbackTarget<K>
  message?: UiTextSource
  retry?(
    error: Error,
    context: C,
  ):
    | {
        /** Check the captured source and attempt at display and activation time. */
        isCurrent(): boolean
        run(): unknown | Promise<unknown>
      }
    | undefined
}

function createHandler<C, K extends 'toast' | 'notification'>(
  kind: K,
  options: UiLoadErrorFeedbackOptions<C, K>,
): UiLoadErrorHandler<C> & { dispose(): void } {
  const target = options.target
  const driver = feedbackTargets.get(toRaw(target))
  const localized = driver?.loadErrorText
  if (target.kind !== kind || !localized)
    throw new Error(
      `Load error feedback requires a factory-created ${kind} target.`,
    )
  const route = createUiFeedbackRoute({ target })
  let disposed = false
  function dispose() {
    disposed = true
    route.dispose()
  }
  if (getCurrentScope()) onScopeDispose(dispose)
  function handle(error: Error, context: C) {
    if (disposed || !driver?.isActive?.() || !localized) return
    const retry = options.retry?.(error, context)
    const running = shallowRef(false)
    let delivery: UiFloatingFeedbackHandle | undefined
    delivery = route.send(() => ({
      kind: 'error',
      dismissible: true,
      message: options.message ?? localized().message,
      actions: retry
        ? [
            {
              key: 'retry',
              label: localized().retry,
              loading: running.value,
              disabled: !retry.isCurrent(),
              async onClick() {
                if (!delivery?.active || running.value || !retry.isCurrent())
                  return
                running.value = true
                try {
                  await retry.run()
                } finally {
                  running.value = false
                }
              },
            },
          ]
        : undefined,
    }))
  }
  return Object.assign(handle, { dispose })
}

export function createUiNotificationLoadErrorHandler<C = unknown>(
  options: UiLoadErrorFeedbackOptions<C, 'notification'>,
) {
  return createHandler('notification', options)
}

export function createUiToastLoadErrorHandler<C = unknown>(
  options: UiLoadErrorFeedbackOptions<C, 'toast'>,
) {
  return createHandler('toast', options)
}
