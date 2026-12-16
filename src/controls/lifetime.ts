import { effectScope, ReactiveEffect, shallowRef, toRaw, triggerRef } from 'vue'
import { normalizeLoadError } from '../loading/load-error'
import { reportObserverError } from '../state/atomic-snapshot'

export interface UiLifetimeActivation {
  readonly first: boolean
  readonly signal: AbortSignal
}

export interface UiLifetimeDeactivation {
  readonly reason: 'deactivate' | 'dispose' | 'detach' | 'parent'
}

export interface UiLifetimeParticipant {
  activate?(event: UiLifetimeActivation): void
  deactivate?(event: UiLifetimeDeactivation): void
  dispose?(): void
}

export interface UiLifetimeBinding {
  readonly active: boolean
  readonly disposed: boolean
  readonly signal: AbortSignal
  attach(
    participant: UiLifetimeParticipant,
  ): (options?: { deactivate?: boolean }) => void
}

export interface UiLifetimeOptions {
  readonly active?: boolean
  readonly parent?: UiLifetimeBinding
  readonly onError?: (
    error: Error,
    context: { readonly phase: keyof UiLifetimeParticipant },
  ) => void
}

export interface UiLifetimeControl {
  readonly state: {
    readonly requestedActive: boolean
    readonly active: boolean
    readonly disposed: boolean
  }
  readonly bindings: { readonly lifetime: UiLifetimeBinding }
  activate(): void
  deactivate(): void
  dispose(): void
}

type Phase = keyof UiLifetimeParticipant
type Registration = {
  readonly key: UiLifetimeParticipant
  readonly participant: UiLifetimeParticipant
  first: boolean
  // A participant without an activation handler has no issued signal.
  activation?: AbortController | true
}

// An error reporter is also application code. Even a broken reporter must
// leave the remaining participants eligible for cleanup.
function fallback(error: unknown) {
  try {
    reportObserverError(error)
  } catch {
    try {
      console.error(error)
    } catch {
      // Even a broken host reporter cannot veto cleanup.
    }
  }
}

function invoke(
  report: UiLifetimeOptions['onError'],
  phase: Phase,
  run: () => unknown,
) {
  function failed(cause: unknown) {
    const error = normalizeLoadError(
      cause,
      'Lifetime ' + phase + ' handler failed.',
    )
    if (!report) return fallback(error)
    try {
      const result: unknown = report(error, { phase })
      if (result != null) void Promise.resolve(result).catch(fallback)
    } catch (failure) {
      fallback(failure)
    }
  }
  try {
    const result = run()
    if (result != null) void Promise.resolve(result).catch(failed)
  } catch (error) {
    failed(error)
  }
}

// All public observations in one tree depend on the same Vue publication.
// Plain state changes across the entire subtree precede this single trigger,
// so even flush:'sync' effects observe a consistent hierarchy.
class Hierarchy {
  readonly publication = shallowRef(0)
  notifying = false

  notify(run: () => void) {
    const previous = this.notifying
    // Immediate activation can read reactive list state. Give notifications
    // their own tracking context so a read completing cannot rerun the effect
    // that constructed the controls. Only the temporary effect belongs to
    // this scope. Handlers run in the caller's scope and keep their watchers.
    const tracking = effectScope(true)
    const notification = tracking.run(() => new ReactiveEffect(run))!
    this.notifying = true
    try {
      notification.run()
    } finally {
      this.notifying = previous
      tracking.stop()
    }
  }
}

// A borrowed binding never exposes the controller or the mutable tree.
// Only bindings from this factory can participate in a coordinated commit.
const scopes = new WeakMap<UiLifetimeBinding, Scope>()

function createBinding(scope: Scope): UiLifetimeBinding {
  const binding = Object.freeze({
    get active() {
      return scope.state.active
    },
    get disposed() {
      return scope.state.disposed
    },
    get signal() {
      return scope.end.signal
    },
    attach: (participant: UiLifetimeParticipant) => scope.attach(participant),
  })
  scopes.set(binding, scope)
  return binding
}

function requireScope(binding: UiLifetimeBinding) {
  const scope = scopes.get(binding)
  if (!scope) throw new TypeError('Expected a lifetime binding.')
  scope.assertAlive()
  return scope
}

// Check ownership before a factory claims any resources. Independent
// disposal uses the same reporting and reentrancy rules as a transition.
export function prepareDisposalPolicy(binding: UiLifetimeBinding) {
  const scope = requireScope(binding)
  return {
    // A disposal guard must not subscribe the caller to Vue publications.
    get disposed() {
      return scope.disposed
    },
    invokePolicy(run: () => unknown) {
      scope.tree.notify(() => invoke(scope.report, 'dispose', run))
    },
  }
}

class Scope {
  readonly tree: Hierarchy
  readonly end = new AbortController()
  readonly children = new Set<Scope>()
  readonly registrations = new Map<UiLifetimeParticipant, Registration>()
  // Silent detach retains just the pending cancellation, never the handlers.
  readonly signals = new Set<AbortController>()
  readonly state: UiLifetimeControl['state']
  readonly report: UiLifetimeOptions['onError']
  parent?: Scope
  requested: boolean
  active: boolean
  disposed = false

  constructor({ parent: binding, active, onError }: UiLifetimeOptions) {
    if (active !== undefined && typeof active !== 'boolean')
      throw new TypeError('Expected a boolean lifetime activity request.')
    if (onError !== undefined && typeof onError !== 'function')
      throw new TypeError('Expected a lifetime error handler.')
    const parent = binding === undefined ? undefined : requireScope(binding)
    this.parent = parent
    this.tree = parent?.tree ?? new Hierarchy()
    this.report = onError
    this.requested = active ?? true
    this.active = this.requested && (parent?.active ?? true)
    const scope = this
    this.state = Object.freeze({
      get active() {
        void scope.tree.publication.value
        return scope.active
      },
      get requestedActive() {
        void scope.tree.publication.value
        return scope.requested
      },
      get disposed() {
        void scope.tree.publication.value
        return scope.disposed
      },
    })
    parent?.children.add(this)
  }

  assertAlive() {
    if (this.disposed) throw new Error('Lifetime has been disposed.')
  }

  attach(participant: UiLifetimeParticipant) {
    this.assertAlive()
    if (!participant || typeof participant !== 'object')
      throw new TypeError('Expected a lifetime participant.')
    for (const phase of ['activate', 'deactivate', 'dispose'] as const) {
      const handler = participant[phase]
      if (handler !== undefined && typeof handler !== 'function')
        throw new TypeError('Expected a lifetime ' + phase + ' handler.')
    }
    const key = toRaw(participant)
    this.assertAlive()
    if (this.registrations.has(key))
      throw new Error('Participant already attached to this lifetime.')
    const registration: Registration = { key, participant, first: true }
    this.registrations.set(key, registration)
    if (this.active) this.tree.notify(() => this.start(registration))

    return ({ deactivate = false } = {}) => {
      if (this.disposed || this.registrations.get(key) !== registration) return
      this.registrations.delete(key)
      const activation = registration.activation
      if (deactivate && activation) {
        this.tree.notify(() => {
          if (activation !== true) {
            this.signals.delete(activation)
            activation.abort()
          }
          this.stop(registration, 'detach')
        })
      }
    }
  }

  start(registration: Registration) {
    const { participant, first } = registration
    registration.activation = true
    registration.first = false
    invoke(this.report, 'activate', () => {
      const activate = participant.activate
      if (!activate) return
      const activation = new AbortController()
      this.signals.add(activation)
      registration.activation = activation
      return activate.call(participant, { signal: activation.signal, first })
    })
  }

  stop(registration: Registration, reason: UiLifetimeDeactivation['reason']) {
    if (!registration.activation) return
    registration.activation = undefined
    invoke(this.report, 'deactivate', () =>
      registration.participant.deactivate?.({ reason }),
    )
  }

  transition(request: boolean | 'dispose') {
    if (request === 'dispose' && this.disposed) return
    this.assertAlive()
    if (request === this.requested) return
    if (this.tree.notifying)
      throw new Error('Cannot reenter a lifetime transition in this hierarchy.')
    this.tree.notify(() => {
      const disposing = request === 'dispose'
      this.requested = request === true
      // Capture registrations before publishing. A participant attaching
      // from a synchronous observer synchronizes independently of this pass.
      const phases: { scope: Scope; registrations: Registration[] }[] = []
      const pending: Scope[] = [this]
      while (pending.length) {
        const scope = pending.pop()!
        const active =
          !disposing && scope.requested && (scope.parent?.active ?? true)
        if (!disposing && active === scope.active) continue
        scope.active = active
        scope.disposed = disposing
        if (disposing) scope.requested = false
        phases.push({ scope, registrations: [...scope.registrations.values()] })
        // Stack children in reverse so the first created is visited first.
        const children = [...scope.children]
        for (let i = children.length - 1; i >= 0; i--) pending.push(children[i])
      }
      try {
        triggerRef(this.tree.publication)
      } catch (error) {
        fallback(error)
      }

      // Reverse preorder gives descendants and later siblings priority on
      // exit. Complete each phase across the tree before starting the next.
      if (request !== true) {
        phases.reverse()
        for (const { scope, registrations } of phases) {
          registrations.reverse()
          for (const controller of scope.signals) controller.abort()
          scope.signals.clear()
        }
        if (disposing) for (const { scope } of phases) scope.end.abort()
      }
      for (const { scope, registrations } of phases) {
        for (const registration of registrations) {
          if (scope.registrations.get(registration.key) !== registration)
            continue
          if (request === true) scope.start(registration)
          else
            scope.stop(
              registration,
              disposing ? 'dispose' : scope === this ? 'deactivate' : 'parent',
            )
        }
      }
      if (disposing) {
        for (const { scope, registrations } of phases) {
          for (const { participant } of registrations)
            invoke(scope.report, 'dispose', () => participant.dispose?.())
          scope.registrations.clear()
          scope.children.clear()
          scope.parent?.children.delete(scope)
          scope.parent = undefined
        }
      }
    })
  }
}

export function createUiLifetimeControl(
  options: UiLifetimeOptions = {},
): UiLifetimeControl {
  const scope = new Scope(options)
  return Object.freeze({
    state: scope.state,
    bindings: Object.freeze({ lifetime: createBinding(scope) }),
    activate: () => scope.transition(true),
    deactivate: () => scope.transition(false),
    dispose: () => scope.transition('dispose'),
  })
}
