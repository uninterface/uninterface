import {
  computed,
  inject,
  toValue,
  watch,
  type InjectionKey,
  type MaybeRefOrGetter,
} from 'vue'

type Length = `${number}px` | `${number}rem`

export interface UiThemeMeasurements {
  readonly 'navigation-rail-icon-size': Length
  readonly 'navigation-rail-inline-size': Length
}

const defaults: UiThemeMeasurements = Object.freeze({
  'navigation-rail-icon-size': '1rem',
  'navigation-rail-inline-size': '4rem',
})

export function createThemeMeasurements(
  backend?: Partial<UiThemeMeasurements>,
  overrides?: MaybeRefOrGetter<Partial<UiThemeMeasurements>>,
) {
  const values = computed(() => {
    const resolved = { ...defaults }
    for (const source of [backend, toValue(overrides)]) {
      for (const [name, value] of Object.entries(source ?? {})) {
        if (!Object.hasOwn(defaults, name))
          throw new Error(`Uninterface: unknown theme measurement "${name}".`)
        if (value === undefined) continue
        if (
          typeof value !== 'string' ||
          !/^(?:\d+(?:\.\d+)?|\.\d+)(?:px|rem)$/.test(value) ||
          !Number.isFinite(Number.parseFloat(value)) ||
          Number.parseFloat(value) <= 0
        )
          throw new Error(
            `Uninterface: theme measurement "${name}" requires a positive px or rem length.`,
          )
        resolved[name as keyof UiThemeMeasurements] = value as Length
      }
    }
    return Object.freeze(resolved)
  })
  const styles = computed<Readonly<Record<string, string>>>(() =>
    Object.freeze(
      Object.fromEntries(
        Object.entries(values.value).map(([name, size]) => [
          `--uninterface-measure-${name}`,
          size,
        ]),
      ),
    ),
  )
  return { values, styles }
}

export const themeMeasurementsKey: InjectionKey<
  ReturnType<typeof createThemeMeasurements>
> = Symbol('uninterface.theme-measurements')

export function useUiThemeMeasurement<Key extends keyof UiThemeMeasurements>(
  name: Key,
) {
  if (!Object.hasOwn(defaults, name))
    throw new Error(`Uninterface: unknown theme measurement "${name}".`)
  const measurements = inject(themeMeasurementsKey, undefined)
  return computed(() => (measurements?.values.value ?? defaults)[name])
}

/** CSS inheritance follows the physical DOM. Project onto app hosts and detached surfaces. */
export function projectThemeMeasurements(
  host: Element,
  measurements: ReturnType<typeof createThemeMeasurements> | undefined,
) {
  if (!measurements || !('style' in host)) return
  const { style } = host as HTMLElement
  const previous = Object.keys(measurements.styles.value).map((name) => ({
    name,
    value: style.getPropertyValue(name),
    priority: style.getPropertyPriority(name),
  }))
  const stop = watch(
    measurements.styles,
    (styles) => {
      for (const [name, value] of Object.entries(styles))
        style.setProperty(name, value)
    },
    { immediate: true, flush: 'sync' },
  )
  return () => {
    stop()
    for (const { name, value, priority } of previous) {
      if (value) style.setProperty(name, value, priority)
      else style.removeProperty(name)
    }
  }
}
