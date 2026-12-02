# UiRegionResizeBoundary

Readonly interface exported from `@uninterface/uninterface`, used by UiRegionLayout.resizeBoundaries.

```ts
interface UiRegionResizeBoundary {
  readonly between: readonly [UiRegionName, UiRegionName]
  readonly label: UiTextSource
  readonly min?: number
  readonly max?: number
  readonly snap?: {
    readonly region: UiRegionName
    readonly points: readonly {
      readonly key: string
      readonly size: `${number}px` | `${number}rem`
      readonly label?: UiTextSource
    }[]
    readonly toggleKey?: string
  }
}
```

Names identify two adjacent allocations in start/main/end order. Label must be meaningful and is the interactive separator's accessible name. Min/max limit the first region's percentage of the pair's combined allocation: defaults 10/90, with `0 < min < max < 100`. Both participating members require numeric division shares; initial values outside the limits throw. The arrangement must fill its axis and use stretch alignment. Missing members release the handle. Both adjacent boundaries can be enabled independently or together. Persistent and external split state are outside this API.

Core owns adjustment and clamping. Backends own operable pointer/touch/keyboard handles and ARIA. Direction, extent, division, participation and limits changes reset adjustment; label/presentation changes preserve it. See [layout framing](../../guides/layout-framing.md) for complete ownership, examples and browser acceptance checks.

With multiple enabled boundaries, a regular adjustment preserves the selected pair's combined allocation and all other shares. All active pair limits are enforced together. Effective limits may narrow because of the neighbouring pair or the measured minima of direct UiContent roots in a vertical arrangement; ARIA and Home/End use those current effective limits. Disabling a boundary removes its constraint; absent pairs do not constrain surviving ones.

`label` accepts [UiTextSource](UiTextSource.md). Core resolves it reactively before presentation; changing text preserves identity and interaction state. Functions must return text synchronously without side effects. See [text-source usage and verification](../../guides/text-sources.md).

Vertical content/container reconciliation can redistribute allocations before a handle movement; insufficient height enables whole-arrangement scrolling. The [vertical resizing guide](../../guides/layout-framing.md#vertical-resizing-and-content-height) defines the supported content roots and observable guarantees. Horizontal regular resizing remains percentage-based.

## Named snap points

A horizontal boundary can declare one or more named sizes for either of
its adjacent regions. A participating boundary with snap points requires
`layout.resize.v2`. Keys must be nonempty and unique within the boundary.
Sizes are positive CSS `px` or `rem` lengths. The optional localized label
describes the active point on the separator. `toggleKey` identifies the
point used by Enter. Points can be declared in any order.

Points at the same measured position share a stop for pointer and
position-based keyboard input. The active point represents that stop
while it still fits. Otherwise, exactly coincident points use declaration
order. Enter can still select its configured key at a shared stop.

At a snap point, the layout holds the named region at its exact size. The
boundary's own regular percentage range does not apply to that position.
The layout preserves the other pane outside the pair whenever feasible
and otherwise redistributes space to satisfy the neighboring boundary.
Points that cannot fit are unavailable. If the active point stops fitting,
the layout returns to the regular split. Updating a size retains the point
identified by its key if the new size fits, and retains the regular split
that point restores to. Key and toggle declaration changes reset the
sizing session.

Dragging 8 CSS pixels past a regular limit snaps to the nearest reachable
point on that side. A closer point can snap as soon as the pointer reaches
its position. Keep dragging to move between points, or bring the pointer
back into the regular range to resume free resizing. Points within the
regular range snap on release within 12 CSS pixels of the point.

Only one point is active in a layout at a time. Selecting a point on
another boundary replaces the active point. The other boundary remains
adjustable while snapped when neither of its panes is the pinned region.
When the configured point is active, Enter on its separator restores the
pinned region's previous regular share and retains any adjustment to the
other boundary as far as the regular limits allow. A region's slot receives
`snapKey` while that region is pinned and `null` otherwise.

See [named snap points](../../guides/layout-framing.md#named-snap-points)
for authoring and interaction.
