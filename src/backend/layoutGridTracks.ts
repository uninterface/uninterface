import type { UiLayoutViewBinding } from './index'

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
  // CSS Grid reserves unused space when flexible factors sum to less than
  // one. Scale small weights together so even a lone fraction fills the rest.
  // https://www.w3.org/TR/css-grid-2/#fr-unit
  let largest = 0
  if (typeof division !== 'string') {
    for (const value of division)
      if (typeof value === 'number') largest = Math.max(largest, value)
  }
  const scale = largest > 0 && largest < 1 ? largest : 1
  return items.map((key, index) => {
    const size = resizeSizes?.[key]
    if (size !== undefined) return `${size}px`
    const value = typeof division === 'string' ? division : division[index]!
    if (value === 'content') return content
    if (value === 'preferred') return 'max-content'
    return `minmax(0, ${value === 'equal' ? 1 : value / scale}fr)`
  })
}
