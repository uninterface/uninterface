<script lang="ts">
  import { useZDecoration } from '../stacking/decoration'
  import { useZAllocations } from '../stacking/allocation'
  import { useZComponent } from '../stacking/runtime'
  import { zLayoutProps } from '../stacking/props'

  import { useUiStrategyNode, provideStrategyView } from '../strategy/context'
  import {
    defineComponent,
    inject,
    provide,
    ref,
    shallowRef,
    onUnmounted,
    nextTick,
    h,
    type PropType,
    type SlotsType,
    type VNode,
  } from 'vue'
  import {
    navigationBoundaryKey,
    type NavigationBoundaryHost,
  } from '../navigation/boundary'
  import View from '@uninterface/backend/UiLayout.vue'
  import { resolveLayout } from '../layout/linear'
  import { normalizeDivisionWeights } from '../layout/weights'
  import { fitVerticalResize } from '../layout/vertical-resize'
  import {
    resolveRegionFraming,
    resolveResizeBoundaries,
    resizeRegionBoundary,
    type UiRegionName,
  } from '../layout/region-boundaries'
  import {
    fitRegionSnap,
    regionBoundaryPosition,
    resolveRegionSnapDeclarations,
    resolveRegionSnapLayout,
    type ActiveRegionSnap,
    type RegionSnapGeometry,
  } from '../layout/region-snap'
  import { uiLayoutFramingQuery } from '../strategy/layout-framing'
  import {
    isLayoutFraming,
    resolveLayoutFraming,
  } from '../presentation/layout-framing'
  import type { UiLayoutViewBinding } from '../backend'
  import GroupView from '@uninterface/backend/UiRegionLayout.vue'
  import { uiBackend } from '@uninterface/backend'
  import { assertUiCapabilities } from '../backend/capabilities'
  import { availableHeightKey } from '../layout/hosting'
  import { resolveScrollPolicy } from '../layout/scroll-policy'
  import {
    hasRegionContent,
    regionNames,
    resolveRegions,
    type UiRegionLayoutProps,
  } from '../layout/regions'

  // One component child is one UiLayout allocation, even with multiple roots.
  const RegionContent = defineComponent({
    name: 'UiRegionContent',
    props: { navigationBoundary: Object as PropType<NavigationBoundaryHost> },
    setup(props, { slots }) {
      // Region content does not inherit the entire outer host's allocation.
      provide(availableHeightKey, ref(undefined))
      provide(navigationBoundaryKey, () => props.navigationBoundary)
      return () => slots.default?.()
    },
  })

  export default defineComponent({
    name: 'UiRegionLayout',
    inheritAttrs: false,
    props: {
      ...zLayoutProps,
      navigationRegion: String as PropType<
        UiRegionLayoutProps['navigationRegion']
      >,
      direction: String as PropType<UiRegionLayoutProps['direction']>,
      align: String as PropType<UiRegionLayoutProps['align']>,
      division: Object as PropType<UiRegionLayoutProps['division']>,
      width: String as PropType<UiRegionLayoutProps['width']>,
      height: String as PropType<UiRegionLayoutProps['height']>,
      scroll: String as PropType<UiRegionLayoutProps['scroll']>,
      ariaLabel: String,
      scrollPolicy: Object as PropType<UiRegionLayoutProps['scrollPolicy']>,
      resizeBoundaries: Array as PropType<
        UiRegionLayoutProps['resizeBoundaries']
      >,
    },
    slots: Object as SlotsType<{
      start?: (scope: { snapKey: string | null }) => VNode[]
      main: (scope: { snapKey: string | null }) => VNode[]
      end?: (scope: { snapKey: string | null }) => VNode[]
    }>,
    setup(props, { slots, attrs }) {
      const z = useZComponent()
      const zDecoration = useZDecoration(z.binding)
      const zParts = useZAllocations(z.binding, () => props.zParts, regionNames)
      const node = useUiStrategyNode('region-layout')
      provideStrategyView(node)
      const framing = node.query(
        uiLayoutFramingQuery,
        (value) =>
          isLayoutFraming(value) &&
          Object.keys(value.regions ?? {}).every((name) =>
            regionNames.includes(name as (typeof regionNames)[number]),
          ),
      )
      const adjusted = shallowRef<{
        signature: string
        shares: (number | 'content')[]
      }>()
      const geometry = shallowRef<{
        signature: string
        available: number
        minimum: Readonly<Record<string, number>>
      }>()
      const snapGeometry = shallowRef<
        RegionSnapGeometry & { signature: string }
      >()
      const activeSnap = shallowRef<ActiveRegionSnap & { signature: string }>()
      let signature = ''
      let allocationKey = ''
      let allocationRevision = 0
      let alive = true
      onUnmounted(() => {
        alive = false
      })
      const availableHeight = inject(availableHeightKey, ref(undefined))
      let topology: string | undefined
      return () => {
        if (!slots.main)
          throw new Error('UiRegionLayout: a main slot is required.')
        for (const name of Object.keys(slots)) {
          if (!regionNames.includes(name as (typeof regionNames)[number]))
            throw new Error(`UiRegionLayout: unsupported slot ${name}.`)
        }
        if (
          props.navigationRegion !== undefined &&
          !['start', 'end'].includes(props.navigationRegion)
        )
          throw new Error(
            'UiRegionLayout: navigationRegion must be start or end.',
          )
        if ((props.align as string) === 'baseline')
          throw new Error(
            'UiRegionLayout: baseline alignment is only supported by UiLayout and UiFlowLayout.',
          )
        const candidate =
          activeSnap.value?.signature === signature
            ? activeSnap.value
            : undefined
        const regionNodes = (name: UiRegionName, snapKey: string | null) =>
          slots[name]?.({ snapKey }) ?? []
        const regions = regionNames
          .map((name) => ({
            name,
            nodes: regionNodes(
              name,
              candidate?.region === name ? candidate.key : null,
            ),
          }))
          .filter(
            ({ name, nodes }) => name === 'main' || hasRegionContent(nodes),
          )
        const group = resolveScrollPolicy({
          ...props,
          'aria-label': props.ariaLabel,
        })
        const currentTopology = group
          ? JSON.stringify([group.id, group.regions])
          : 'flow'
        if (topology !== undefined && topology !== currentTopology)
          throw new Error(
            'UiRegionLayout: changing scroll group membership requires a new layout instance.',
          )
        topology = currentTopology
        const presentation = resolveLayoutFraming(
          framing.value.status === 'answered'
            ? framing.value.value
            : props.navigationRegion
              ? { separators: 'visible' }
              : {},
        )
        const zItems = zParts.sync(
          regions.map((r) => ({ key: r.name, name: r.name })),
        )
        const hasFraming =
          framing.value.status === 'answered' || Boolean(props.navigationRegion)
        const hasExtensions =
          hasFraming || Boolean(props.resizeBoundaries?.length)
        if (group) {
          if (hasExtensions)
            throw new Error(
              'UiRegionLayout: framing and resizing currently require an ordinary region arrangement.',
            )
          assertUiCapabilities(uiBackend, ['layout.region-scroll.v1'])
          if (availableHeight.value === undefined)
            throw new Error(
              'UiRegionLayout: scroll-policy requires a bounded space offer from its host.',
            )
          return h(
            GroupView,
            {
              ...attrs,
              binding: {
                height: availableHeight.value,
                regions: regions.map(({ name }) => name),
                group,
                zItems,
                'aria-label': props.ariaLabel!,
              },
            },
            Object.fromEntries(
              regions.map(({ name, nodes }) => [
                name,
                () =>
                  h(
                    RegionContent,
                    { key: name },
                    { default: () => zParts.wrap(name, nodes) },
                  ),
              ]),
            ),
          )
        }
        const names = regions.map(({ name }) => name)
        const declaredDivision = resolveRegions(props, names)
        // Bound working shares before boundary percentages, measured sizes
        // and snap calculations multiply or add them. Preserve the original
        // declaration below so even equivalent new ratios reset adjustments.
        const initialDivision = props.resizeBoundaries?.length
          ? normalizeDivisionWeights(declaredDivision)
          : declaredDivision
        resolveResizeBoundaries(props, names, initialDivision)
        const snapDeclarations = resolveRegionSnapDeclarations(props)
        // The declaration, not an incidental rerender or translated label, resets adjustment.
        const nextAllocationKey = JSON.stringify([
          names,
          props.direction,
          props.width,
          props.height,
          declaredDivision,
          props.resizeBoundaries?.map(({ between, min, max, snap }) => [
            between,
            min,
            max,
            snap && [
              snap.region,
              snap.toggleKey,
              Array.isArray(snap.points) &&
                snap.points.map((point) => point?.key),
            ],
          ]),
        ])
        if (nextAllocationKey !== allocationKey) {
          allocationKey = nextAllocationKey
          signature = String(++allocationRevision)
        }
        const currentShares = () =>
          adjusted.value?.signature === signature
            ? adjusted.value.shares
            : initialDivision
        const fitted = () =>
          geometry.value?.signature === signature &&
          props.direction !== 'horizontal' &&
          Object.keys(geometry.value.minimum).length > 0 &&
          props.resizeBoundaries?.length
            ? fitVerticalResize(
                props,
                names,
                currentShares(),
                geometry.value.available,
                geometry.value.minimum,
              )
            : undefined
        const sizing = fitted()
        const regular = sizing?.shares ?? currentShares()
        const currentSnap =
          candidate?.signature === signature ? candidate : undefined
        const snapSizing =
          snapGeometry.value?.signature === signature &&
          snapGeometry.value.available > 0
            ? resolveRegionSnapLayout(
                props,
                names,
                regular,
                snapGeometry.value,
                currentSnap,
              )
            : undefined
        const selected = snapSizing?.selected
        const pinned = selected ? currentSnap : undefined
        const division = selected?.shares ?? regular
        if (candidate && !pinned) {
          const region = regions.find(({ name }) => name === candidate.region)
          if (region) region.nodes = regionNodes(region.name, null)
          void nextTick(() => {
            if (activeSnap.value === candidate) activeSnap.value = undefined
          })
        }
        const regularProps = pinned
          ? {
              ...props,
              resizeBoundaries: props.resizeBoundaries?.filter(
                ({ between }) => between.join(':') !== pinned.boundary,
              ),
            }
          : props
        const resolved = resolveLayout(
          { ...props, division, 'aria-label': props.ariaLabel },
          names.length,
        )
        const adjustable = resolveResizeBoundaries(
          regularProps,
          names,
          division,
          sizing?.minimumShares,
        )
        const boundaries =
          pinned && snapSizing
            ? snapSizing.boundaries.map((boundary) => {
                const current = adjustable.find(
                  ({ key }) => key === boundary.key,
                )
                if (
                  current &&
                  current.first !== pinned.region &&
                  current.second !== pinned.region
                )
                  return current
                const first = names.indexOf(boundary.first)
                const share = division[first] as number
                const value =
                  (100 * share) / (share + (division[first + 1] as number))
                return { ...boundary, min: value, max: value, value }
              })
            : adjustable
        if (boundaries.length && resolved.align !== 'stretch')
          throw new Error(
            'UiRegionLayout: resizing requires stretched region allocations.',
          )
        const hasSnapBoundary = boundaries.some(({ key }) =>
          snapDeclarations.has(key),
        )
        const requirements = [
          'layout.regions.v1',
          'layout.linear.v1',
          'layout.reactive.v1',
          'layout.division.v1',
        ]
        if (props.align !== undefined) requirements.push('layout.align.v2')
        if (resolved.scroll !== 'none' || sizing?.overflow)
          requirements.push('layout.scroll.v1')
        if (hasFraming) requirements.push('layout.framing.v1')
        if (boundaries.length)
          requirements.push(
            hasSnapBoundary ? 'layout.resize.v2' : 'layout.resize.v1',
          )
        assertUiCapabilities(uiBackend, requirements)
        const currentSignature = signature
        const binding: UiLayoutViewBinding = {
          ...resolved,
          spacing: 'none',
          zItems,
          zResize: zDecoration(boundaries.length > 0),
          items: names,
          'aria-label':
            props.ariaLabel ??
            (sizing?.overflow
              ? boundaries.map((b) => b.label).join(', ')
              : undefined),
          framing: hasExtensions
            ? resolveRegionFraming(
                names,
                presentation,
                Object.fromEntries(
                  regionNames.map((name) => [
                    name,
                    zItems[name]?.resolved()?.elevation ?? 0,
                  ]),
                ) as Record<(typeof regionNames)[number], number>,
              )
            : undefined,
          // A different point size invalidates an in-flight gesture's coordinates,
          // while the point key and remembered regular allocation retain identity.
          resizeIdentity: hasSnapBoundary
            ? JSON.stringify([
                signature,
                props.resizeBoundaries?.map(({ snap }) =>
                  snap?.points.map(({ size }) => size),
                ),
              ])
            : signature,
          resizeSizes:
            pinned && selected
              ? { [pinned.region]: selected.size }
              : sizing?.sizes,
          measureSnap: hasSnapBoundary
            ? (available, rem) => {
                if (
                  !alive ||
                  signature !== currentSignature ||
                  !Number.isFinite(available) ||
                  !Number.isFinite(rem) ||
                  available < 0 ||
                  rem <= 0
                )
                  return
                const previous = snapGeometry.value
                if (
                  previous?.signature !== signature ||
                  previous.available !== available ||
                  previous.rem !== rem
                )
                  snapGeometry.value = { signature, available, rem }
              }
            : undefined,
          resizeOverflow: sizing?.overflow,
          measureResize:
            boundaries.length && resolved.direction === 'vertical'
              ? (available, minimum) => {
                  if (
                    !alive ||
                    signature !== currentSignature ||
                    !Number.isFinite(available) ||
                    available < 0 ||
                    Object.values(minimum).some(
                      (value) => !Number.isFinite(value) || value < 0,
                    )
                  )
                    return
                  const next = { signature, available, minimum }
                  if (JSON.stringify(geometry.value) !== JSON.stringify(next))
                    geometry.value = next
                }
              : undefined,
          resizeBoundaries: boundaries.map((boundary) => {
            function resize(value: number) {
              if (
                !alive ||
                signature !== currentSignature ||
                !Number.isFinite(value)
              )
                return
              if (
                pinned &&
                activeSnap.value === pinned &&
                boundary.key !== pinned.boundary
              ) {
                if (
                  boundary.first === pinned.region ||
                  boundary.second === pinned.region
                )
                  return
                const shares = resizeRegionBoundary(
                  regularProps,
                  names,
                  division,
                  boundary.key,
                  value,
                )
                activeSnap.value = { ...pinned, shares }
                return
              }
              activeSnap.value = undefined
              const currentSizing = fitted()
              // At the fitted minima no movement is possible. Persisting
              // temporary shares here would keep the unmeasured pane at
              // zero height even after the host grows.
              if (currentSizing?.expansionOverflow) return
              const shares = currentSizing?.shares ?? currentShares()
              adjusted.value = {
                signature,
                shares: resizeRegionBoundary(
                  props,
                  names,
                  shares,
                  boundary.key,
                  value,
                  currentSizing?.minimumShares,
                ),
              }
            }
            const snap = snapDeclarations.get(boundary.key)
            const freelyResizable = snapSizing?.boundaries.find(
              ({ key }) => key === boundary.key,
            )
            const choices = snapSizing?.choices.get(boundary.key)
            if (!snap || !snapSizing || !freelyResizable || !choices)
              return { ...boundary, resize }

            const { stops: points, keys } = choices
            const position = (
              shares: readonly (number | 'content')[],
              value: number,
            ) =>
              regionBoundaryPosition(
                names,
                boundary,
                shares,
                value,
                snapSizing.scale,
              )
            const actual = position(division, boundary.value)
            const actualStart = position(division, 0)
            const actualExtent = position(division, 100) - actualStart
            const percent = (px: number, limit: number) => {
              // Both ends of a tiny pair can round to the same position.
              // Preserve the logical limit there and clamp any outside snap.
              if (actualExtent === 0) {
                if (px < actualStart) return 0
                if (px > actualStart) return 100
                return limit
              }
              return Math.min(
                100,
                Math.max(0, (100 * (px - actualStart)) / actualExtent),
              )
            }
            const active =
              pinned?.boundary === boundary.key ? pinned : undefined
            const resizingBesideSnap = Boolean(pinned && !active)
            const resizeShares = resizingBesideSnap ? division : regular
            const resizeLimits = resizingBesideSnap ? boundary : freelyResizable
            const origin = position(resizeShares, 0)
            const extent = position(resizeShares, 100) - origin
            const min = position(resizeShares, resizeLimits.min)
            const max = position(resizeShares, resizeLimits.max)
            return {
              ...boundary,
              min: Math.min(
                boundary.value,
                percent(
                  Math.min(min, points[0]?.position ?? min),
                  resizeLimits.min,
                ),
              ),
              max: Math.max(
                boundary.value,
                percent(
                  Math.max(max, points.at(-1)?.position ?? max),
                  resizeLimits.max,
                ),
              ),
              resize,
              snap: {
                position: actual,
                min,
                max,
                step: extent / 100,
                regularValue: freelyResizable.value,
                points,
                activeKey: active?.key,
                toggleKey:
                  snap.toggleKey !== undefined && keys.has(snap.toggleKey)
                    ? snap.toggleKey
                    : undefined,
                valueText: active ? selected?.label : undefined,
                select(key: string, restoreValue?: number) {
                  if (
                    !alive ||
                    signature !== currentSignature ||
                    !keys.has(key)
                  )
                    return
                  if (
                    restoreValue !== undefined &&
                    restoreValue !== freelyResizable.value
                  ) {
                    adjusted.value = {
                      signature,
                      shares: resizeRegionBoundary(
                        props,
                        names,
                        currentShares(),
                        boundary.key,
                        restoreValue,
                      ),
                    }
                  }
                  activeSnap.value = {
                    signature,
                    boundary: boundary.key,
                    region: snap.region,
                    key,
                    shares: active?.shares,
                  }
                },
                restore() {
                  if (!alive || signature !== currentSignature) return
                  if (active?.shares) {
                    const extent = currentShares()[
                      names.indexOf(active.region)
                    ] as number
                    const shares = fitRegionSnap(
                      names,
                      division,
                      boundary,
                      props.resizeBoundaries ?? [],
                      active.region,
                      extent,
                      1 / snapSizing.scale,
                      true,
                    )
                    if (shares) adjusted.value = { signature, shares }
                  }
                  activeSnap.value = undefined
                },
                resize(px: number) {
                  resize((100 * (px - origin)) / extent)
                },
              },
            }
          }),
        }
        const navigationBoundary = (
          name: (typeof regionNames)[number],
        ): NavigationBoundaryHost | undefined => {
          if (name !== props.navigationRegion) return undefined
          const horizontal = resolved.direction === 'horizontal'
          return {
            axis: horizontal ? 'vertical' : 'horizontal',
            edge: horizontal
              ? name === 'start'
                ? 'inline-end'
                : 'inline-start'
              : name === 'start'
                ? 'block-end'
                : 'block-start',
          }
        }
        return h(
          View,
          { ...attrs, binding },
          Object.fromEntries(
            regions.map(({ name, nodes }) => [
              name,
              () =>
                h(
                  RegionContent,
                  { key: name, navigationBoundary: navigationBoundary(name) },
                  { default: () => zParts.wrap(name, nodes) },
                ),
            ]),
          ),
        )
      }
    },
  })
</script>
