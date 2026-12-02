import {
  onActivated,
  onDeactivated,
  ref,
  shallowRef,
  watchPostEffect,
  type CSSProperties,
  type ShallowRef,
} from 'vue'
import type { UiLayoutViewBinding } from './index'

export function flowSpacerLayoutStyle(
  binding: UiLayoutViewBinding,
): CSSProperties | undefined {
  if (!binding.spacers?.length) return
  return {
    display: binding.inline ? 'inline-flex' : 'flex',
    flexDirection: binding.direction === 'horizontal' ? 'row' : 'column',
    alignItems: binding.align,
  }
}

export function flowSpacerItemStyle(
  binding: UiLayoutViewBinding,
  key: string,
  gap: string,
  atWrap = false,
): CSSProperties | undefined {
  if (!binding.spacers?.length) return
  if (!binding.spacers.includes(key)) {
    // An oversized peer may overflow its wrapper, but its wrapper must fit
    // on one line so the following spacer can stay at that line's end.
    return binding.wrap ? { maxInlineSize: '100%' } : undefined
  }

  const vertical = binding.direction === 'vertical'
  const full = vertical ? binding.height === 'full' : binding.width === 'full'
  const style: CSSProperties = {
    flex: full && !atWrap ? '1 0 0px' : '0 0 0px',
  }
  if (binding.items.length === 1) return style

  // Remove the one peer gap introduced by this empty item. An interior
  // spacer fits at the end of the preceding line when its next peer wraps.
  const first = key === binding.items[0]
  if (first && binding.items.length === binding.spacers.length) return style
  const offset = `calc(0px - (${gap}))`
  if (vertical) {
    if (first) style.marginBlockEnd = offset
    else style.marginBlockStart = offset
  } else if (first) style.marginInlineEnd = offset
  else style.marginInlineStart = offset
  return style
}

/** Observe the backend's actual flex allocation wrappers when spacers can grow. */
export function useUiFlowSpacerWrap(
  root: ShallowRef<HTMLElement | undefined>,
  getBinding: () => UiLayoutViewBinding,
  itemId: (key: string) => string,
) {
  const active = ref(true)
  const atWrap = shallowRef<ReadonlySet<string>>(new Set())
  onActivated(() => (active.value = true))
  onDeactivated(() => (active.value = false))

  watchPostEffect((cleanup) => {
    const host = root.value
    const view = host?.ownerDocument.defaultView
    const binding = getBinding()
    if (
      !active.value ||
      !host ||
      !view ||
      !binding.wrap ||
      binding.direction !== 'horizontal' ||
      binding.width !== 'full' ||
      !binding.spacers?.length
    ) {
      if (atWrap.value.size) atWrap.value = new Set()
      return
    }

    const spacerKeys = new Set(binding.spacers)
    const firstPeer = binding.items.findIndex((key) => !spacerKeys.has(key))
    const lastPeer =
      binding.items.length -
      1 -
      [...binding.items].reverse().findIndex((key) => !spacerKeys.has(key))
    if (
      firstPeer < 0 ||
      !binding.items
        .slice(firstPeer + 1, lastPeer)
        .some((key) => spacerKeys.has(key))
    ) {
      if (atWrap.value.size) atWrap.value = new Set()
      return
    }
    const children = new Map(
      Array.from(host.children, (child) => [child.id, child]),
    )
    const allocations = binding.items.map((key) => ({
      key,
      element: children.get(itemId(key)),
    }))
    let frame: number | undefined
    const measure = () => {
      frame = undefined
      if (!host.isConnected || !host.clientWidth) return
      const rtl = view.getComputedStyle(host).direction === 'rtl'
      const next = new Set<string>()
      let previous: DOMRect | undefined
      let spacers: string[] = []
      for (const { key, element } of allocations) {
        if (spacerKeys.has(key)) {
          if (previous) spacers.push(key)
          continue
        }
        if (!element?.getClientRects().length) continue
        const bounds = element.getBoundingClientRect()
        if (previous && spacers.length) {
          const distance = rtl
            ? previous.left - bounds.right
            : bounds.left - previous.right
          // A wrapped peer restarts at inline-start. Flex collects lines
          // before resolving growth, so disabling growth keeps the line break.
          // https://www.w3.org/TR/css-flexbox-1/#algo-line-break
          if (
            distance < -0.5 ||
            (distance <= 0.5 &&
              bounds.top >= previous.bottom &&
              bounds.top > previous.top)
          )
            for (const spacer of spacers) next.add(spacer)
        }
        previous = bounds
        spacers = []
      }
      if (
        next.size !== atWrap.value.size ||
        [...next].some((key) => !atWrap.value.has(key))
      )
        atWrap.value = next
    }
    const schedule = () => {
      if (frame === undefined && view.requestAnimationFrame)
        frame = view.requestAnimationFrame(measure)
    }
    const resize = view.ResizeObserver && new view.ResizeObserver(schedule)
    resize?.observe(host)
    for (const { element } of allocations) if (element) resize?.observe(element)
    // Inherited gap or direction changes can rearrange a line without resizing the host.
    const mutation = new view.MutationObserver(schedule)
    for (
      let element: HTMLElement | null = host;
      element;
      element = element.parentElement
    )
      mutation.observe(element, { attributeFilter: ['class', 'dir', 'style'] })
    view.addEventListener('resize', schedule)
    schedule()
    cleanup(() => {
      resize?.disconnect()
      mutation.disconnect()
      view.removeEventListener('resize', schedule)
      if (frame !== undefined) view.cancelAnimationFrame(frame)
    })
  })
  return atWrap
}
