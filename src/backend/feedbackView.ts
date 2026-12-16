import {
  computed,
  nextTick,
  onBeforeUnmount,
  onMounted,
  ref,
  watch,
  type Ref,
} from 'vue'
import { useUiZPopup } from '../stacking/overlays'
import type { UiFeedbackItemViewProps } from './index'

/** Shared interaction/lifecycle protocol; native markup and transitions stay in each backend. */
export function useUiFeedbackView(
  props: UiFeedbackItemViewProps,
  root: Ref<HTMLElement | undefined>,
  options: { autoPresent?: boolean } = {},
) {
  useUiZPopup(() => root.value, { source: 'feedback item', scope: true })
  const announced = ref(false)
  let origin: HTMLElement | null = null
  let pointerInteraction = false
  let document: Document | undefined
  const visibility = () =>
    props.onPause(
      'document',
      Boolean(props.pauseWhenHidden && document?.hidden),
    )
  const summary = computed(() =>
    announced.value
      ? [props.title, props.message, ...(props.details ?? [])]
          .filter(Boolean)
          .join('. ')
      : '',
  )
  const role = computed(() =>
    props.announcement === 'off'
      ? undefined
      : props.announcement === 'assertive'
        ? 'alert'
        : 'status',
  )
  function focusOut(event: FocusEvent) {
    if (!root.value?.contains(event.relatedTarget as Node | null))
      props.onPause('focus', false)
  }
  function recoverFocus() {
    const element = root.value
    if (!element?.contains(element.ownerDocument.activeElement)) return
    // Pointer dismissal must not pause a sibling's clock. Keyboard
    // dismissal continues with a sibling when one is available.
    if (!pointerInteraction) {
      const next = [
        ...(element.parentElement?.querySelectorAll<HTMLElement>(
          '[data-ui-feedback-item]:not([data-closing]) button:not(:disabled), [data-ui-feedback-item]:not([data-closing]) input:not(:disabled)',
        ) ?? []),
      ].find((candidate) => !element.contains(candidate))
      next?.focus()
      if (!element.contains(element.ownerDocument.activeElement)) return
    }
    if (
      origin?.isConnected &&
      !origin.closest('[inert], [data-ui-feedback-item]')
    ) {
      origin.focus()
      if (!element.contains(element.ownerDocument.activeElement)) return
    }
    // A connected page origin can be inert behind the current modal.
    // Its dialog stays focusable even after an empty viewport disappears.
    const fallback = element.closest('dialog') ?? element.parentElement
    fallback?.focus()
  }
  watch(
    () => props.open,
    (value) => {
      if (!value) recoverFocus()
    },
    { flush: 'pre' },
  )
  onMounted(async () => {
    document = root.value?.ownerDocument
    origin = document?.activeElement as HTMLElement | null
    document?.addEventListener('visibilitychange', visibility)
    visibility()
    await nextTick()
    announced.value = true
    if (options.autoPresent !== false) props.onPresented()
  })
  onBeforeUnmount(() => {
    recoverFocus()
    document?.removeEventListener('visibilitychange', visibility)
  })
  return {
    summary,
    role,
    events: {
      onPointerdownCapture: () => {
        pointerInteraction = true
      },
      onKeydownCapture: () => {
        pointerInteraction = false
      },
      onPointerenter: () => {
        if (props.pauseOnHover) props.onPause('hover', true)
      },
      onPointerleave: () => props.onPause('hover', false),
      onFocusin: () => {
        if (props.pauseOnFocus) props.onPause('focus', true)
      },
      onFocusout: focusOut,
      onKeydown: (event: KeyboardEvent) => {
        if (
          event.key === 'Escape' &&
          !event.defaultPrevented &&
          // Let a nested dialog or popover handle Escape and its close guard.
          (event.target as Element).closest('dialog, [popover]') ===
            root.value?.closest('dialog, [popover]') &&
          props.dismissible
        ) {
          // The trigger lives inside the delivery even when its popup is
          // teleported. Let the active overlay's document listener apply
          // its Escape policy before the delivery can dismiss itself.
          if (
            (event.target as Element).closest(
              '[data-ui-overlay-trigger][aria-haspopup="dialog"][aria-expanded="true"]',
            )
          )
            return
          event.preventDefault()
          event.stopPropagation()
          // Focus may have returned here while Escape is still held.
          if (!event.repeat) props.onDismissRequest()
        }
      },
    },
  }
}
