import { requireUiText } from '../text/source'
import { resolveResizeBoundaries, type UiRegionName } from './region-boundaries'
import type { UiRegionLayoutProps } from './regions'

type Shares = readonly (number | 'content')[]
type Boundary = ReturnType<typeof resolveResizeBoundaries>[number]

export interface RegionSnapGeometry {
  available: number
  rem: number
}

export function resolveRegionSnapDeclarations(props: UiRegionLayoutProps) {
  const declarations = new Map<
    string,
    {
      region: UiRegionName
      points: { key: string; amount: number; rem: boolean; label?: string }[]
      toggleKey?: string
    }
  >()
  for (const { between, snap } of props.resizeBoundaries ?? []) {
    if (snap === undefined) continue
    const fail = (message: string): never => {
      throw new Error(`UiRegionLayout: ${message}`)
    }
    if (props.direction !== 'horizontal')
      fail('snap points require horizontal resizing.')
    if (
      !snap ||
      !between.includes(snap.region) ||
      !Array.isArray(snap.points) ||
      !snap.points.length
    )
      fail('snap requires an adjacent region and at least one point.')
    const keys = new Set<string>()
    const points = snap.points.map(({ key, size, label }) => {
      if (typeof key !== 'string' || !key.trim() || keys.has(key))
        fail('snap point keys must be nonempty and unique within the boundary.')
      if (
        typeof size !== 'string' ||
        !/^(?:\d+(?:\.\d+)?|\.\d+)(?:px|rem)$/.test(size)
      )
        fail('snap point sizes must be positive px or rem lengths.')
      const amount = Number.parseFloat(size)
      const rem = size.endsWith('rem')
      if (!Number.isFinite(amount) || amount <= 0)
        fail('snap point sizes must be positive px or rem lengths.')
      keys.add(key)
      return {
        key,
        amount,
        rem,
        label:
          label === undefined
            ? undefined
            : requireUiText(
                label,
                'UiRegionLayout: snap point labels must be meaningful.',
              ),
      }
    })
    if (snap.toggleKey !== undefined && !keys.has(snap.toggleKey))
      fail('toggleKey must identify a snap point on its boundary.')
    declarations.set(between.join(':'), {
      region: snap.region,
      points,
      toggleKey: snap.toggleKey,
    })
  }
  return declarations
}

export function regionShareTotal(shares: Shares) {
  return shares.reduce<number>(
    (sum, share) => sum + (typeof share === 'number' ? share : 0),
    0,
  )
}

export function regionBoundaryPosition(
  names: readonly UiRegionName[],
  boundary: Boundary,
  shares: Shares,
  percentage: number,
  scale: number,
) {
  const first = names.indexOf(boundary.first)
  const pair = (shares[first] as number) + (shares[first + 1] as number)
  return (
    (regionShareTotal(shares.slice(0, first)) + (pair * percentage) / 100) *
    scale
  )
}

/** A snap fixes one track. The remaining numeric space has at most two tracks. */
export function fitRegionSnap(
  names: readonly UiRegionName[],
  shares: Shares,
  boundary: Boundary,
  declarations: NonNullable<UiRegionLayoutProps['resizeBoundaries']>,
  region: UiRegionName,
  size: number,
  minimum: number,
  restoring = false,
) {
  const index = names.indexOf(region)
  const total = regionShareTotal(shares)
  const remaining = total - size
  const others = names
    .map((_, i) => i)
    .filter((i) => i !== index && typeof shares[i] === 'number')
  if (size < minimum || remaining < minimum * others.length || !others.length)
    return
  const [first, second] = others
  const result = [...shares]
  result[index] = size
  if (second === undefined) {
    result[first] = remaining
    return result
  }

  let low = minimum
  let high = remaining - minimum
  const affine = (name: UiRegionName): [number, number] => {
    const i = names.indexOf(name)
    if (i === index) return [0, size]
    if (i === first) return [1, 0]
    return [-1, remaining]
  }
  function constrain(slope: number, offset: number) {
    if (slope > 0) low = Math.max(low, -offset / slope)
    else if (slope < 0) high = Math.min(high, -offset / slope)
  }
  for (const other of declarations) {
    if (
      (!restoring && other.between.join(':') === boundary.key) ||
      !other.between.every((name) => names.includes(name))
    )
      continue
    const [a, b] = affine(other.between[0])
    const [c, d] = affine(other.between[1])
    const min = (other.min ?? 10) / 100
    const max = (other.max ?? 90) / 100
    constrain((1 - min) * a - min * c, (1 - min) * b - min * d)
    constrain(max * c - (1 - max) * a, max * d - (1 - max) * b)
  }
  if (low > high) return
  // Leave the pane outside the adjusted pair at its old size when feasible.
  const preferred =
    names[first] === boundary.first || names[first] === boundary.second
      ? remaining - (shares[second] as number)
      : (shares[first] as number)
  result[first] = Math.max(low, Math.min(high, preferred))
  result[second] = remaining - result[first]
  return result
}

export interface ActiveRegionSnap {
  boundary: string
  region: UiRegionName
  key: string
  shares?: Shares
}

interface RegionSnapPoint {
  key: string
  position: number
  shares: Shares
  size: number
  label?: string
}

export function resolveRegionSnapLayout(
  props: UiRegionLayoutProps,
  names: readonly UiRegionName[],
  regular: Shares,
  geometry: RegionSnapGeometry,
  active?: ActiveRegionSnap,
) {
  const declarations = resolveRegionSnapDeclarations(props)
  const boundaries = resolveResizeBoundaries(props, names, regular)
  const scale = geometry.available / regionShareTotal(regular)
  const choices = new Map<
    string,
    { stops: RegionSnapPoint[]; keys: ReadonlySet<string> }
  >()
  let selected: RegionSnapPoint | undefined
  for (const boundary of boundaries) {
    const snap = declarations.get(boundary.key)
    if (!snap) continue
    const activeKey = active?.boundary === boundary.key ? active.key : undefined
    const options = snap.points.flatMap((point) => {
      const size = point.amount * (point.rem ? geometry.rem : 1)
      const shares = fitRegionSnap(
        names,
        active?.boundary === boundary.key
          ? (active.shares ?? regular)
          : regular,
        boundary,
        props.resizeBoundaries ?? [],
        snap.region,
        size / scale,
        1 / scale,
      )
      if (!shares) return []
      const first = names.indexOf(boundary.first)
      return [
        {
          key: point.key,
          position: regionShareTotal(shares.slice(0, first + 1)) * scale,
          shares,
          size,
          label: point.label,
        },
      ]
    })
    if (activeKey) selected = options.find(({ key }) => key === activeKey)
    options.sort((a, b) => a.position - b.position)
    // Position-based input uses one stop for coincident points. Their keys
    // remain available to Enter, and an active point represents its stop.
    const stops: RegionSnapPoint[] = []
    let stopPosition = -Infinity
    for (const point of options) {
      if (point.position - stopPosition > 0.01) {
        stopPosition = point.position
        stops.push(point)
      } else if (point.key === activeKey) {
        stops[stops.length - 1] = point
      }
    }
    choices.set(boundary.key, {
      stops,
      keys: new Set(options.map(({ key }) => key)),
    })
  }
  return { choices, boundaries, selected, scale }
}
