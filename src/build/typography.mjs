const roles = ['text', 'monospace']
const monospaceScope =
  ':where(code, pre, kbd, samp, :is(code, pre, kbd, samp) [lang])'
const properties = {
  preset: {
    text: '--uninterface-font-set-family',
    monospace: '--uninterface-font-set-monospace-family',
  },
  override: {
    text: '--uninterface-font-profile-family',
    monospace: '--uninterface-font-profile-monospace-family',
  },
}

function validateObject(value, name) {
  if (!value || typeof value !== 'object' || Array.isArray(value))
    throw new TypeError(`${name} must be an object.`)
}

function validateKeys(value, allowed, name) {
  validateObject(value, name)
  for (const key of Object.keys(value)) {
    if (!allowed.includes(key))
      throw new TypeError(`Unknown ${name} key: ${key}.`)
  }
}

function fontStack(stack, name) {
  const message = `${name} must be a nonempty list of font family names.`
  if (!Array.isArray(stack) || !stack.length) throw new TypeError(message)

  const families = []
  for (let index = 0; index < stack.length; index++) {
    // Array iteration methods such as some() skip holes in JS/TS profiles.
    const family = Object.hasOwn(stack, index) ? stack[index] : undefined
    if (
      typeof family !== 'string' ||
      !family.trim() ||
      /[\p{Cc}]/u.test(family)
    )
      throw new TypeError(message)
    families.push(family.trim())
  }
  return families
}

function cssFamilies(families) {
  return families
    .map((family) =>
      /^-?[_a-z][\w-]*$/i.test(family) &&
      !/^(inherit|initial|unset|revert|revert-layer|default)$/i.test(family)
        ? family
        : `"${family.replace(/["\\]/g, '\\$&')}"`,
    )
    .join(', ')
}

function languageStack(value, base, name) {
  if (Array.isArray(value)) return fontStack(value, name)
  validateKeys(value, ['before', 'families'], name)
  const insertAt = base?.indexOf(value.before) ?? -1
  if (insertAt < 0)
    throw new TypeError(
      `${name}.before must name a family in the default stack.`,
    )
  return [
    ...base.slice(0, insertAt),
    ...fontStack(value.families, `${name}.families`),
    ...base.slice(insertAt),
  ]
}

/** Compile a typography profile into ordinary CSS. */
export function createUiTypographyCss(profile) {
  validateKeys(profile, ['mode', 'languages', ...roles], 'Typography profile')
  const { mode = 'override', languages = {} } = profile
  if (mode !== 'preset' && mode !== 'override')
    throw new TypeError('Typography mode must be preset or override.')
  validateObject(languages, 'Typography languages')

  const defaults = new Map()
  for (const role of roles) {
    if (profile[role] !== undefined)
      defaults.set(role, fontStack(profile[role], role))
  }

  const enabled = new Set(defaults.keys())
  const byLanguage = new Map()
  for (const [key, stacks] of Object.entries(languages)) {
    validateKeys(stacks, roles, `Typography language ${key}`)
    const stacksByRole = new Map()
    for (const role of roles) {
      if (stacks[role] === undefined) continue
      enabled.add(role)
      stacksByRole.set(
        role,
        cssFamilies(
          languageStack(stacks[role], defaults.get(role), `${key}.${role}`),
        ),
      )
    }
    for (const range of key.split(',')) {
      const tag = range.trim().toLowerCase()
      if (!/^[a-z]{1,8}(?:-[a-z0-9]{1,8})*$/.test(tag) || byLanguage.has(tag))
        throw new TypeError(
          `Invalid or repeated typography language range: ${range}.`,
        )
      byLanguage.set(tag, stacksByRole)
    }
  }

  if (!enabled.size) return ''
  // Language ranges match subtag prefixes. More specific matches go later
  // within a role so they win at equal selector specificity.
  const ordered = [...byLanguage].sort(
    ([a], [b]) => a.split('-').length - b.split('-').length,
  )
  const rules = [
    '/* Generated typography. Language boundaries reset to the profile defaults.\n' +
      '   More specific language ranges follow broader ranges in CSS source order.\n' +
      '   https://www.w3.org/TR/selectors-4/#the-lang-pseudo\n' +
      '   https://www.w3.org/TR/css-cascade-5/#cascade-sort */',
  ]
  for (const role of enabled) {
    const monospace = role === 'monospace'
    const rule = (selector, value) =>
      `${selector} {\n  ${properties[mode][role]}: ${value};\n}`
    const stack = defaults.get(role)
    let value = stack ? cssFamilies(stack) : 'initial'
    if (!stack && monospace) {
      const native = 'var(--uninterface-native-monospace-family, monospace)'
      value =
        mode === 'preset'
          ? native
          : `var(--uninterface-font-set-monospace-family, ${native})`
    }
    // Resolve monospace fallbacks at the element that uses them. Referenced
    // custom properties are resolved before inheritance, so an ancestor's
    // cached fallback would miss closer toolkit token overrides.
    // https://www.w3.org/TR/css-variables-1/#cycles
    rules.push(rule(monospace ? monospaceScope : ':root,\n[lang]', value))
    const languageScope = monospace ? monospaceScope : ':is(:root, [lang])'
    for (const [tag, stacksByRole] of ordered) {
      const selection = stacksByRole.get(role)
      if (selection !== undefined)
        rules.push(rule(`${languageScope}:lang(${tag})`, selection))
    }
  }
  return `${rules.join('\n\n')}\n`
}
