import {
  prepareDisposalPolicy,
  type UiLifetimeActivation,
  type UiLifetimeBinding,
  type UiLifetimeDeactivation,
} from './lifetime'

type Context<C> = { readonly control: C; readonly lifetime: UiLifetimeBinding }

export type UiLifetimeParticipation<
  C,
  A extends string = never,
  D extends string = never,
> =
  | {
      readonly lifetime?: UiLifetimeBinding
      readonly lifetimePolicy?: undefined
    }
  | {
      readonly lifetime: UiLifetimeBinding
      readonly lifetimePolicy?: {
        readonly activate?:
          | A
          | ((event: Context<C> & UiLifetimeActivation) => void)
        readonly deactivate?:
          | D
          | ((event: Context<C> & UiLifetimeDeactivation) => void)
        readonly dispose?: (event: Context<C>) => void
      }
    }

function resolvePolicy<K extends string, E>(
  phase: 'activate' | 'deactivate',
  policy: K | ((event: E) => void) | undefined,
  presets?: Record<K, (event: E) => unknown>,
) {
  if (policy === undefined || typeof policy === 'function') return policy
  if (typeof policy === 'string' && presets && Object.hasOwn(presets, policy))
    return presets[policy]
  throw new TypeError('Unsupported lifetimePolicy.' + phase + '.')
}

// Validate before acquiring resources. An active lifetime calls back inside
// attach(), so the control must be complete and independently disposable
// before it connects, even before its factory returns.
export function prepareLifetime<
  C extends { dispose(): void },
  A extends string = never,
  D extends string = never,
>(
  { lifetime, lifetimePolicy }: UiLifetimeParticipation<C, A, D>,
  actions?: {
    activate: Record<A, (context: Context<C> & UiLifetimeActivation) => unknown>
    deactivate: Record<
      D,
      (context: Context<C> & UiLifetimeDeactivation) => unknown
    >
  },
) {
  if (lifetime === undefined) {
    if (lifetimePolicy !== undefined)
      throw new TypeError('lifetimePolicy requires a lifetime binding.')
    return
  }
  const owner = prepareDisposalPolicy(lifetime)
  if (
    lifetimePolicy !== undefined &&
    (!lifetimePolicy ||
      typeof lifetimePolicy !== 'object' ||
      Array.isArray(lifetimePolicy))
  )
    throw new TypeError('Invalid lifetimePolicy.')
  const { activate, deactivate, dispose } = lifetimePolicy ?? {}
  const onActivate = resolvePolicy('activate', activate, actions?.activate)
  const onDeactivate = resolvePolicy(
    'deactivate',
    deactivate,
    actions?.deactivate,
  )
  if (dispose !== undefined && typeof dispose !== 'function')
    throw new TypeError('Unsupported lifetimePolicy.dispose.')

  let detach: (() => void) | undefined
  let ending = false
  let control: C | undefined
  // Once the tree commits disposal, only its scheduled callback may start
  // cleanup. Unconnected controls can still roll back failed construction.
  const awaitingDisposal = () => detach !== undefined && owner.disposed
  return {
    get ending() {
      return ending
    },
    get awaitingDisposal() {
      return awaitingDisposal()
    },
    connect(instance: C) {
      if (ending) return
      // A formatter or editor factory may have ended the lifetime while
      // constructing the control. Roll back any resources it acquired.
      if (owner.disposed) {
        instance.dispose()
        throw new Error('Lifetime has been disposed.')
      }
      control = instance
      const context = { control: instance, lifetime }
      const remove = lifetime.attach({
        activate:
          onActivate &&
          ((event) => {
            if (!ending) return onActivate({ ...context, ...event })
          }),
        deactivate:
          onDeactivate &&
          ((event) => {
            if (!ending) return onDeactivate({ ...context, ...event })
          }),
        dispose: () => {
          detach = undefined
          return instance.dispose()
        },
      })
      if (ending) remove()
      else detach = remove
    },
    beginDisposal() {
      if (ending || awaitingDisposal()) return false
      ending = true
      detach?.()
      detach = undefined
      const instance = control
      control = undefined
      if (dispose && instance)
        owner.invokePolicy(() => dispose({ control: instance, lifetime }))
      return true
    },
  }
}
