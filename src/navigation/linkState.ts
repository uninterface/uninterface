import {
  computed,
  inject,
  onDeactivated,
  provide,
  ref,
  shallowRef,
  watch,
  type ComputedRef,
  type InjectionKey,
} from 'vue'

export interface UiLinkState {
  readonly hovered: boolean
  readonly pressed: boolean
  readonly focusVisible: boolean
  readonly current: boolean
  readonly disabled: boolean
}

const linkStateKey: InjectionKey<ComputedRef<UiLinkState> | undefined> = Symbol(
  'uninterface.link.state',
)

export function useUiLinkState() {
  return inject(linkStateKey, undefined)
}

export function stopUiLinkState() {
  provide(linkStateKey, undefined)
}

export function provideUiLinkState(
  current: () => boolean,
  disabled: () => boolean,
  buttonRole: () => boolean,
) {
  const target = shallowRef<HTMLElement>()
  const hovered = ref(false)
  const pressed = ref(false)
  const focusVisible = ref(false)
  let releasePress: (() => void) | undefined

  function endPress() {
    releasePress?.()
    releasePress = undefined
    pressed.value = false
  }
  function reset() {
    endPress()
    hovered.value = false
    focusVisible.value = false
  }
  onDeactivated(reset)
  watch(disabled, (value) => {
    // Focus and pointer location can outlast a change in availability.
    if (value) endPress()
  })
  watch(
    target,
    (element, _, cleanup) => {
      if (!element) return
      const controller = new AbortController()
      const options = { signal: controller.signal }
      const window = element.ownerDocument.defaultView
      const syncFocus = () => {
        focusVisible.value = element.matches(':focus-visible')
      }
      element.addEventListener(
        'pointerenter',
        (event) => {
          hovered.value = event.pointerType !== 'touch'
        },
        options,
      )
      element.addEventListener(
        'pointerleave',
        () => {
          hovered.value = false
          endPress()
        },
        options,
      )
      element.addEventListener(
        'pointerdown',
        (event) => {
          syncFocus()
          if (event.button !== 0 || !event.isPrimary || disabled()) return
          endPress()
          pressed.value = true
          const pointer = new AbortController()
          releasePress = () => pointer.abort()
          const release = (completion: PointerEvent) => {
            if (completion.pointerId === event.pointerId) endPress()
          }
          const capture = { capture: true, signal: pointer.signal }
          window?.addEventListener('pointerup', release, capture)
          window?.addEventListener('pointercancel', release, capture)
          window?.addEventListener('blur', endPress, capture)
        },
        options,
      )
      element.addEventListener('focus', syncFocus, options)
      element.addEventListener(
        'blur',
        () => {
          focusVisible.value = false
          endPress()
        },
        options,
      )
      function activationKey(event: KeyboardEvent) {
        return event.key === 'Enter' || (buttonRole() && event.key === ' ')
      }
      element.addEventListener(
        'keydown',
        (event) => {
          if (event.target !== element) return
          syncFocus()
          if (!disabled() && activationKey(event)) pressed.value = true
        },
        options,
      )
      element.addEventListener(
        'keyup',
        (event) => {
          if (activationKey(event)) endPress()
          syncFocus()
        },
        options,
      )
      syncFocus()
      cleanup(() => {
        controller.abort()
        reset()
      })
    },
    { flush: 'sync' },
  )

  provide(
    linkStateKey,
    computed(() => ({
      hovered: !disabled() && hovered.value,
      pressed: !disabled() && pressed.value,
      focusVisible: focusVisible.value,
      current: current(),
      disabled: disabled(),
    })),
  )
  return target
}
