import {
  callWithAsyncErrorHandling,
  ErrorCodes,
  getCurrentInstance,
  mergeProps,
  type VNode,
} from 'vue'
import { ordinaryLinkActivation, type UiLinkBinding } from './control'

type LinkTarget = {
  captureKeys: string[]
  listener: EventListener
  request: (event: MouseEvent) => void
}

const linkTargets = new WeakMap<Element, LinkTarget>()
const clickListeners = new WeakMap<Event, EventListener>()

function element(vnode?: VNode | null) {
  return vnode?.el?.nodeType === 1 ? (vnode.el as Element) : undefined
}

function detach(target: Element | undefined) {
  if (!target) return
  const state = linkTargets.get(target)
  if (!state) return
  target.removeEventListener('click', state.listener, true)
  linkTargets.delete(target)
}

export function linkActivationAttributes(
  attributes: Record<string, unknown>,
  unavailable: () => boolean,
  getBinding: () => UiLinkBinding | undefined,
) {
  const owner = getCurrentInstance()
  const captureKeys = Object.keys(attributes).filter(
    (key) =>
      attributes[key] &&
      key !== 'onClickCapture' &&
      key.includes('Capture') &&
      /^on(?:Click|:click)(?:Once|Passive|Capture)+$/.test(key),
  )

  function guard(event: MouseEvent) {
    if (!unavailable()) return false
    event.preventDefault()
    event.stopImmediatePropagation()
    return true
  }

  function request(event: MouseEvent) {
    if (guard(event)) return
    const binding = getBinding()
    if (binding && ordinaryLinkActivation(event, binding.href === undefined))
      callWithAsyncErrorHandling(
        () => binding.request(event),
        owner,
        ErrorCodes.NATIVE_EVENT_HANDLER,
      )
  }

  function sync(vnode: VNode, previous?: VNode | null) {
    const target = element(vnode)
    const oldTarget = element(previous)
    if (oldTarget !== target) detach(oldTarget)
    if (!target) return
    if (!getBinding()) {
      detach(target)
      return
    }

    const previousState = linkTargets.get(target)
    if (previousState) {
      const added = captureKeys.some(
        (key) => !previousState.captureKeys.includes(key),
      )
      previousState.request = request
      previousState.captureKeys = captureKeys
      if (!added) return

      // A Vue update during capture can add a listener for the next click.
      // Keep the previous routing listener until the current dispatch ends.
      const retired = previousState.listener
      setTimeout(() => target.removeEventListener('click', retired, true), 0)
    }

    const listener: EventListener = (event) => {
      if (
        clickListeners.get(event) === listener &&
        linkTargets.get(target) === state
      )
        state.request(event as MouseEvent)
    }
    const state = previousState ?? { captureKeys, listener, request }
    state.listener = listener
    linkTargets.set(target, state)
    // Vue has installed its capture listeners by the time these hooks run.
    // A final capture listener also runs when an author only stops propagation.
    // https://dom.spec.whatwg.org/#concept-event-listener-inner-invoke
    target.addEventListener('click', listener, true)
  }

  return mergeProps(
    {
      onClickCapture(event: MouseEvent) {
        if (guard(event)) return
        const state = linkTargets.get(event.currentTarget as Element)
        if (state) clickListeners.set(event, state.listener)
      },
    },
    attributes,
    {
      onVnodeMounted: sync,
      onVnodeUpdated: sync,
      onVnodeBeforeUnmount: (vnode: VNode) => detach(element(vnode)),
    },
  )
}
