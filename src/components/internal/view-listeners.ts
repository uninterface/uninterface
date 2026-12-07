import { uiTargetAttributeName } from '../../backend/targetAttributes'

export function withoutTargetAttributes(
  attrs: Record<string, unknown>,
  reserved: readonly string[],
) {
  return Object.fromEntries(
    Object.entries(attrs).filter(
      ([key]) => !reserved.includes(uiTargetAttributeName(key)),
    ),
  )
}

export function withoutViewListeners(
  attrs: Record<string, unknown>,
  reserved: readonly string[],
) {
  return Object.fromEntries(
    Object.entries(attrs).filter(([key]) => {
      if (!/^on[^a-z]/.test(key)) return true
      const name = key
        .slice(2)
        .replace(/^:/, '')
        .replace(/(?:Once|Capture|Passive)+$/, '')
        .replaceAll('-', '')
      return !reserved.some(
        (event) =>
          name.toLowerCase() === event.replaceAll('-', '').toLowerCase(),
      )
    }),
  )
}
