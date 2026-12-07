import type { UiFeedbackHandle, UiFeedbackMessageSource } from './routing'
export interface FeedbackDriver {
  loadErrorText?(): { message: string; retry: string }
  isActive?(): boolean
  send(
    owner: symbol,
    source: UiFeedbackMessageSource,
    options?: unknown,
  ): UiFeedbackHandle
  clear(owner?: symbol): void
}
export const feedbackTargets = new WeakMap<object, FeedbackDriver>()
