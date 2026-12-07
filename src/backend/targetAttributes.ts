// Start with common HTML global attributes. The adapter keeps control-specific
// role, state and behavior explicit. https://html.spec.whatwg.org/multipage/dom.html#global-attributes
const globalAttributes = new Set(
  'accesskey class contenteditable dir draggable enterkeyhint hidden id inert inputmode itemid itemprop itemref itemscope itemtype lang part role slot spellcheck style tabindex title translate'.split(
    ' ',
  ),
)
const controlAttributes = {
  root: new Set<string>(),
  anchor: new Set(
    'download hreflang ping referrerpolicy rel target type'.split(' '),
  ),
  button: new Set(
    'autofocus form formaction formenctype formmethod formnovalidate formtarget name value'.split(
      ' ',
    ),
  ),
  form: new Set(
    'accept-charset action autocomplete enctype method name novalidate rel target'.split(
      ' ',
    ),
  ),
  input: new Set(
    'autocapitalize autocomplete autocorrect autofocus cols dirname form list maxlength minlength name pattern placeholder required rows size wrap'.split(
      ' ',
    ),
  ),
  select: new Set('autocomplete autofocus form name required'.split(' ')),
} as const
const nativeEvents = new Set(
  (
    'animationcancel animationend animationiteration animationstart auxclick beforeinput blur change click compositionend compositionstart compositionupdate contextmenu copy cut dblclick ' +
    'drag dragend dragenter dragleave dragover dragstart drop focus focusin focusout gotpointercapture input invalid ' +
    'keydown keypress keyup lostpointercapture mousedown mouseenter mouseleave mousemove mouseout mouseover mouseup ' +
    'paste pointercancel pointerdown pointerenter pointerleave pointermove pointerout pointerover pointerup ' +
    'reset scroll scrollend select selectionchange submit touchcancel touchend touchmove touchstart transitioncancel transitionend transitionrun transitionstart wheel'
  ).split(' '),
)

export function uiTargetAttributeName(key: string) {
  return key.replace(/^[.^]/, '').toLowerCase()
}

/** Select the caller's DOM attributes before binding them to a toolkit view. */
export function uiNativeAttributes(
  attributes: Record<string, unknown>,
  target: keyof typeof controlAttributes,
): Record<string, unknown> {
  return Object.fromEntries(
    Object.entries(attributes).filter(([key]) => {
      if (/^on[^a-z]/.test(key)) {
        const event = key
          .slice(2)
          .replace(/^:/, '')
          .replace(/(?:Once|Capture|Passive)+$/, '')
          .toLowerCase()
        return nativeEvents.has(event)
      }
      const name = uiTargetAttributeName(key)
      return (
        globalAttributes.has(name) ||
        controlAttributes[target].has(name) ||
        name.startsWith('aria-') ||
        name.startsWith('data-')
      )
    }),
  )
}

/** Apply consumer attributes and Vue listeners to a toolkit's native target. */
type Listener = {
  event: string
  options: AddEventListenerOptions
  value: unknown
  invoke: EventListener
}
const previous = new WeakMap<
  Element,
  { names: Set<string>; listeners: Map<string, Listener> }
>()

export function syncUiTargetAttributes(
  target: Element,
  attributes: Record<string, unknown>,
) {
  const old = previous.get(target)
  const nativeNames = new Set(
    Object.keys(attributes).map(uiTargetAttributeName),
  )
  for (const name of old?.names ?? [])
    if (!nativeNames.has(name)) target.removeAttribute(name)
  const names = new Set<string>()
  const listeners = old?.listeners ?? new Map<string, Listener>()
  for (const [name, listener] of listeners) {
    if (attributes[name] != null) continue
    target.removeEventListener(
      listener.event,
      listener.invoke,
      listener.options,
    )
    listeners.delete(name)
  }
  for (const [key, value] of Object.entries(attributes)) {
    const name = /^on[^a-z]/.test(key) ? key : uiTargetAttributeName(key)
    // Class/style describe the toolkit surface and are applied by the view.
    if (['class', 'style', 'value', 'checked'].includes(name)) continue
    if (/^on[^a-z]/.test(name)) {
      if (value == null) continue
      const existing = listeners.get(key)
      if (existing) {
        // Keep the invoker so updates do not re-arm an already fired once listener.
        existing.value = value
        continue
      }
      let event = name.slice(2)
      const options: AddEventListenerOptions = {}
      let match: RegExpMatchArray | null
      while ((match = event.match(/(Once|Passive|Capture)$/))) {
        options[match[1].toLowerCase() as 'once' | 'passive' | 'capture'] = true
        event = event.slice(0, -match[1].length)
      }
      event = event.startsWith(':')
        ? event.slice(1)
        : event.replace(/\B([A-Z])/g, '-$1').toLowerCase()
      const listener: Listener = {
        event,
        options,
        value,
        invoke(event) {
          const handlers = Array.isArray(listener.value)
            ? listener.value
            : [listener.value]
          let stopped = false
          const original = event.stopImmediatePropagation
          event.stopImmediatePropagation = function () {
            stopped = true
            original.call(this)
          }
          try {
            for (const handler of handlers) {
              if (stopped) break
              if (typeof handler === 'function') handler(event)
            }
          } finally {
            event.stopImmediatePropagation = original
          }
        },
      }
      target.addEventListener(event, listener.invoke, options)
      listeners.set(key, listener)
      continue
    }
    names.add(name)
    if (value === undefined || value === null || value === false)
      target.removeAttribute(name)
    else target.setAttribute(name, String(value))
  }
  previous.set(target, { names, listeners })
}
