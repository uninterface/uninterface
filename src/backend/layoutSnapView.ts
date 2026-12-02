import {
  onActivated,
  onDeactivated,
  ref,
  watchPostEffect,
  type ShallowRef,
} from 'vue'
import type { UiLayoutViewBinding, UiLayoutResizeViewBinding } from './index'

type Snap = NonNullable<UiLayoutResizeViewBinding['snap']>

export function observeLayoutSnap(
  root: ShallowRef<HTMLElement | undefined>,
  getBinding: () => UiLayoutViewBinding,
  itemId: (key: string) => string,
) {
  const active = ref(true)
  onActivated(() => {
    active.value = true
  })
  onDeactivated(() => {
    active.value = false
  })
  watchPostEffect((cleanup) => {
    const host = root.value
    const { measureSnap, resizeIdentity, items, division } = getBinding()
    if (!active.value || !host || !measureSnap || !Array.isArray(division))
      return
    const document = host.ownerDocument
    const view = document.defaultView!
    const numeric = new Set<Element | null>(
      items.flatMap((key, i) =>
        typeof division[i] === 'number'
          ? [document.getElementById(itemId(key))]
          : [],
      ),
    )
    const px = (value: string) => Number.parseFloat(value) || 0
    const measure = () => {
      if (!host.isConnected || resizeIdentity !== getBinding().resizeIdentity)
        return
      const children = Array.from(host.children).filter((child) => {
        const css = view.getComputedStyle(child)
        return (
          css.display !== 'none' &&
          css.position !== 'absolute' &&
          css.position !== 'fixed'
        )
      })
      const style = view.getComputedStyle(host)
      const available =
        host.clientWidth -
        px(style.paddingInlineStart) -
        px(style.paddingInlineEnd) -
        children.reduce(
          (sum, child) =>
            numeric.has(child) ? sum : sum + (child as HTMLElement).offsetWidth,
          0,
        ) -
        Math.max(0, children.length - 1) * px(style.columnGap)
      measureSnap(
        Math.max(0, available),
        px(view.getComputedStyle(document.documentElement).fontSize),
      )
    }
    const observer =
      typeof view.ResizeObserver === 'function'
        ? new view.ResizeObserver(measure)
        : undefined
    observer?.observe(host)
    observer?.observe(document.documentElement)
    for (const child of host.children)
      if (!numeric.has(child)) observer?.observe(child)
    const mutation = new view.MutationObserver(measure)
    mutation.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['style', 'class'],
    })
    view.addEventListener('resize', measure)
    measure()
    cleanup(() => {
      observer?.disconnect()
      mutation.disconnect()
      view.removeEventListener('resize', measure)
    })
  })
  watchPostEffect((cleanup) => {
    const host = root.value
    if (!host || !active.value) return
    const labelled: HTMLElement[] = []
    for (const boundary of getBinding().resizeBoundaries ?? []) {
      const label = boundary.snap?.valueText
      if (!label) continue
      const handle = Array.from(host.children).find(
        (child): child is HTMLElement =>
          child.getAttribute('role') === 'separator' &&
          child.getAttribute('aria-controls') === itemId(boundary.first),
      )
      if (!handle) continue
      handle.setAttribute('aria-valuetext', label)
      labelled.push(handle)
    }
    cleanup(() =>
      labelled.forEach((handle) => handle.removeAttribute('aria-valuetext')),
    )
  })
}

const tolerance = 0.01
const snapDistance = 12
const snapOvershoot = 8

export function resizeSnapByKey(
  snap: Snap,
  command: 'Home' | 'End' | 'Enter' | 'previous' | 'next',
  step: number,
) {
  if (command === 'Enter') {
    if (snap.activeKey === snap.toggleKey && snap.activeKey) snap.restore()
    else if (snap.toggleKey) snap.select(snap.toggleKey)
    else return false
    return true
  }
  const points = snap.points
  if (command === 'Home' || command === 'End') {
    const point = command === 'Home' ? points[0] : points.at(-1)
    const limit = command === 'Home' ? snap.min : snap.max
    if (
      point &&
      (command === 'Home' ? point.position <= limit : point.position >= limit)
    )
      snap.select(point.key)
    else snap.resize(limit)
    return true
  }

  const direction = command === 'next' ? 1 : -1
  const ordered = command === 'next' ? points : [...points].reverse()
  const point = ordered.find(
    (point) => direction * (point.position - snap.position) > tolerance,
  )
  const towardRegular =
    direction > 0
      ? snap.position < snap.max - tolerance
      : snap.position > snap.min + tolerance
  const target = Math.min(
    snap.max,
    Math.max(snap.min, snap.position + direction * step),
  )
  if (
    point &&
    (!towardRegular || direction * (point.position - target) <= tolerance)
  )
    snap.select(point.key)
  else if (towardRegular) snap.resize(target)
  return true
}

function nearestSnapPoint(points: Snap['points'], position: number) {
  return points.reduce<Snap['points'][number] | undefined>(
    (nearest, point) =>
      !nearest ||
      Math.abs(point.position - position) <
        Math.abs(nearest.position - position)
        ? point
        : nearest,
    undefined,
  )
}

export function resizeSnapByPointer(
  snap: Snap,
  position: number,
  restoreValue: number,
  settling: boolean,
) {
  const regularPosition = Math.min(snap.max, Math.max(snap.min, position))
  if (position !== regularPosition) {
    const outsidePoints = snap.points.filter(({ position: pointPosition }) =>
      position < snap.min ? pointPosition < snap.min : pointPosition > snap.max,
    )
    const point = nearestSnapPoint(outsidePoints, position)
    if (point) {
      const overshoot = Math.abs(position - regularPosition)
      const capture = Math.min(
        snapOvershoot,
        Math.abs(point.position - regularPosition),
      )
      // Keep the drag snapped on this side until it returns to the regular range.
      if (
        overshoot >= capture ||
        outsidePoints.some(({ key }) => key === snap.activeKey)
      ) {
        if (point.key !== snap.activeKey) snap.select(point.key, restoreValue)
        return
      }
    }
  }

  if (settling) {
    const point = nearestSnapPoint(
      snap.points.filter(
        ({ position }) => position >= snap.min && position <= snap.max,
      ),
      position,
    )
    if (point && Math.abs(point.position - position) <= snapDistance) {
      if (point.key !== snap.activeKey) snap.select(point.key, restoreValue)
      return
    }
  }

  snap.resize(position)
}
