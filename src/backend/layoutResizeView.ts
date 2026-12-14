import {
  onUpdated,
  onBeforeUnmount,
  onDeactivated,
  useId,
  watch,
  shallowRef,
} from 'vue'
import { observeVerticalResize } from './verticalResizeView'
import {
  observeLayoutSnap,
  resizeSnapByKey,
  resizeSnapByPointer,
} from './layoutSnapView'
import type { UiLayoutViewBinding, UiLayoutResizeViewBinding } from './index'

/** Optional DOM interaction helper. Views still own markup, dimensions, focus and presentation. */
export function useUiLayoutResizeView(getBinding: () => UiLayoutViewBinding) {
  const id = useId()
  const itemId = (key: string) => `${id}-allocation-${encodeURIComponent(key)}`
  const resizeRoot = shallowRef<HTMLElement>()
  // DOM insertion removes an existing node from its parent during adoption.
  // https://dom.spec.whatwg.org/#concept-node-insert
  // https://dom.spec.whatwg.org/#concept-node-adopt
  // When Vue reorders with insertBefore, Chromium can blur a nested editor.
  // Recover focus only if it fell back to the body. Blur handlers may have
  // already run by the time Vue finishes the update.
  let moved: HTMLElement | undefined
  watch(
    () => getBinding().items,
    (next, prior) => {
      const root = resizeRoot.value
      const active = root?.ownerDocument.activeElement
      if (!root || !active || active === root || !root.contains(active)) return
      if (next.every((key, index) => prior[index] === key)) return
      const positions = new Map(prior.map((key, index) => [key, index]))
      let last = -1
      for (const key of next) {
        const index = positions.get(key)
        if (index === undefined) continue
        if (index < last) {
          if (active instanceof root.ownerDocument.defaultView!.HTMLElement)
            moved = active
          break
        }
        last = index
      }
    },
  )
  onUpdated(() => {
    const target = moved
    moved = undefined
    if (
      target?.isConnected &&
      resizeRoot.value?.contains(target) &&
      target.ownerDocument.activeElement === target.ownerDocument.body
    )
      target.focus()
  })
  observeVerticalResize(resizeRoot, getBinding, itemId)
  observeLayoutSnap(resizeRoot, getBinding, itemId)
  const boundaryAfter = (key: string) =>
    getBinding().resizeBoundaries?.find((boundary) => boundary.first === key)
  let cancel: (() => void) | undefined
  const stop = () => {
    cancel?.()
    cancel = undefined
  }
  onBeforeUnmount(stop)
  onDeactivated(stop)
  watch(
    () =>
      JSON.stringify([
        getBinding().resizeIdentity,
        getBinding().direction,
        getBinding().items,
        getBinding().resizeBoundaries?.map(({ key }) => key),
      ]),
    stop,
    { flush: 'sync' },
  )

  function onKeydown(
    event: KeyboardEvent,
    boundary: UiLayoutResizeViewBinding,
  ) {
    const horizontal = getBinding().direction === 'horizontal'
    const target = event.currentTarget as HTMLElement
    const rtl =
      target.ownerDocument.defaultView!.getComputedStyle(target).direction ===
      'rtl'
    const previous = horizontal ? (rtl ? 'ArrowRight' : 'ArrowLeft') : 'ArrowUp'
    const next = horizontal ? (rtl ? 'ArrowLeft' : 'ArrowRight') : 'ArrowDown'
    const step = event.shiftKey ? 10 : 1
    if (boundary.snap) {
      const command =
        event.key === previous
          ? 'previous'
          : event.key === next
            ? 'next'
            : event.key === 'Home' ||
                event.key === 'End' ||
                event.key === 'Enter'
              ? event.key
              : undefined
      if (
        !command ||
        !resizeSnapByKey(boundary.snap, command, step * boundary.snap.step)
      )
        return
      event.preventDefault()
      event.stopPropagation()
      stop()
      return
    }
    let value: number
    if (event.key === 'Home') value = boundary.min
    else if (event.key === 'End') value = boundary.max
    else if (event.key === previous) value = boundary.value - step
    else if (event.key === next) value = boundary.value + step
    else return
    event.preventDefault()
    event.stopPropagation()
    stop()
    boundary.resize(value)
  }

  function onPointerdown(
    event: PointerEvent,
    boundary: UiLayoutResizeViewBinding,
  ) {
    if (event.button !== 0 || event.isPrimary === false) return
    const target = event.currentTarget as HTMLElement
    const doc = target.ownerDocument
    const view = doc.defaultView!
    const a = doc
      .getElementById(itemId(boundary.first))
      ?.getBoundingClientRect()
    const b = doc
      .getElementById(itemId(boundary.second))
      ?.getBoundingClientRect()
    if (!a || !b) return
    const horizontal = getBinding().direction === 'horizontal'
    const extent = horizontal ? a.width + b.width : a.height + b.height
    if (extent <= 0) return
    stop()
    event.preventDefault()
    event.stopPropagation()
    target.focus()
    const origin = horizontal ? event.clientX : event.clientY
    const rtl = horizontal && view.getComputedStyle(target).direction === 'rtl'
    const pointer = event.pointerId
    const offset = (x: number, y: number) =>
      ((horizontal ? x : y) - origin) * (rtl ? -1 : 1)
    let movedAlongAxis = false
    const drag = (dragEvent: PointerEvent) => {
      if (dragEvent.pointerId !== pointer) return
      const moving = dragEvent.type === 'pointermove'
      if (moving) dragEvent.preventDefault()
      if (moving || dragEvent.type === 'pointerup') {
        const delta = offset(dragEvent.clientX, dragEvent.clientY)
        const current = boundaryAfter(boundary.first)
        if (boundary.snap && current?.snap) {
          // Ignore off-axis motion before the drag starts and still settle
          // a drag that comes back to its original position.
          movedAlongAxis ||= delta !== 0
          if (movedAlongAxis)
            resizeSnapByPointer(
              current.snap,
              boundary.snap.position + delta,
              boundary.snap.regularValue,
              !moving,
            )
        } else if (moving)
          current?.resize(boundary.value + (100 * delta) / extent)
      }
      if (!moving) stop()
    }
    doc.addEventListener('pointermove', drag, { passive: false })
    doc.addEventListener('pointerup', drag)
    doc.addEventListener('pointercancel', drag)
    view.addEventListener('blur', stop)
    view.addEventListener('resize', stop)
    cancel = () => {
      doc.removeEventListener('pointermove', drag)
      doc.removeEventListener('pointerup', drag)
      doc.removeEventListener('pointercancel', drag)
      view.removeEventListener('blur', stop)
      view.removeEventListener('resize', stop)
    }
  }
  return { resizeRoot, itemId, boundaryAfter, onKeydown, onPointerdown }
}
