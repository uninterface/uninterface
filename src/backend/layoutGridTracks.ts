import type { UiLayoutViewBinding } from './index'
import { normalizeDivisionWeights } from '../layout/weights'

/** One grid track per allocation. Views insert their own separators and handles. */
export function layoutGridTracks(binding: UiLayoutViewBinding): string[] {
  const { direction, division, scroll, items, resizeSizes } = binding
  // A bounded row can shrink toward the wrapper's zero minimum. Preserve
  // intrinsic height vertically and independent action targets in scroll rows
  // without forcing wrappable messages to their preferred width.
  // CSS Sizing intrinsic sizes https://www.w3.org/TR/css-sizing-3/#intrinsic-sizes
  const content =
    direction === 'vertical'
      ? 'max-content'
      : scroll === 'horizontal' || scroll === 'both'
        ? 'minmax(min-content, auto)'
        : 'auto'
  const tracks =
    typeof division === 'string'
      ? division
      : normalizeDivisionWeights(
          division,
          (index) => resizeSizes?.[items[index]] !== undefined,
        )
  return items.map((key, index) => {
    const size = resizeSizes?.[key]
    if (size !== undefined) return `${size}px`
    const value = typeof tracks === 'string' ? tracks : tracks[index]!
    if (value === 'content') return content
    if (value === 'preferred') return 'max-content'
    return `minmax(0, ${value === 'equal' ? 1 : value}fr)`
  })
}
