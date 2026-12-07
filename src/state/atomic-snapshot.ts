import { isProxy, shallowRef } from 'vue'
import { normalizeLoadError } from '../loading/load-error'

export type UiRequestState<I, R> = Readonly<
  | { status: 'idle' }
  | { status: 'loading'; input: I }
  | { status: 'ready'; input: I; result: R }
  | { status: 'error'; input: I; error: Error }
>

export type UiRequestOutcome<R> = Readonly<
  | { status: 'ready'; result: R }
  | { status: 'error'; error: Error }
  | { status: 'superseded' }
>

type RequestInput<F> = Extract<
  F,
  { status: 'loading'; input: unknown }
>['input']
type RequestResult<F> = Extract<
  F,
  { status: 'ready'; result: unknown }
>['result']
type RequestField<S> = {
  [K in Extract<keyof S, string>]-?: S[K] extends UiRequestState<
    RequestInput<S[K]>,
    RequestResult<S[K]>
  >
    ? UiRequestState<RequestInput<S[K]>, RequestResult<S[K]>> extends S[K]
      ? K
      : never
    : never
}[Extract<keyof S, string>]

// A runner closes over one field. Distributing its input and result types
// over a union would allow a provider for one member to run on another.
type SingleField<K, All = K> = K extends All
  ? [All] extends [K]
    ? K
    : never
  : never

export interface UiAtomicSnapshot<S extends object> {
  read(): Readonly<S>
  commit(
    update: (current: Readonly<S>) => Readonly<S> | undefined,
    afterCommit?: (previous: Readonly<S>, committed: Readonly<S>) => void,
  ): boolean
  latestRequest<K extends RequestField<S> & keyof S>(
    field: K & SingleField<K>,
    provider: (
      input: RequestInput<S[NoInfer<K>]>,
      context: { readonly signal: AbortSignal },
    ) =>
      | RequestResult<S[NoInfer<K>]>
      | PromiseLike<RequestResult<S[NoInfer<K>]>>,
  ): (
    input: RequestInput<S[K]>,
  ) => Promise<UiRequestOutcome<RequestResult<S[K]>>>
}

interface Request {
  readonly abort: AbortController
  supersede(): void
}

function ownRecord<S extends object>(record: Readonly<S>): Readonly<S> {
  if (record instanceof Promise) {
    void record.catch(() => {})
    throw new TypeError('An atomic snapshot update must be synchronous.')
  }
  if (typeof record !== 'object' || record === null || isProxy(record))
    throw new TypeError('An atomic snapshot requires a plain data record.')
  const prototype = Object.getPrototypeOf(record)
  if (prototype !== Object.prototype && prototype !== null)
    throw new TypeError('An atomic snapshot requires a plain data record.')
  const properties = Object.getOwnPropertyDescriptors(record)
  for (const key of Reflect.ownKeys(properties))
    if (!('value' in Reflect.get(properties, key)))
      throw new TypeError('An atomic snapshot requires data properties.')
  return Object.freeze(
    Object.defineProperties(Object.create(prototype), properties),
  )
}

export function reportObserverError(error: unknown) {
  if (typeof globalThis.reportError === 'function')
    globalThis.reportError(error)
  else console.error(error)
}

export function createUiAtomicSnapshot<S extends object>(
  initial: Readonly<S>,
): UiAtomicSnapshot<S> {
  const current = shallowRef({
    state: ownRecord(initial),
    requests: new Map<keyof S, Request>() as ReadonlyMap<keyof S, Request>,
  })
  let preparing = false

  function publish(
    update: (state: Readonly<S>) => Readonly<S> | undefined,
    afterCommit?: (previous: Readonly<S>, committed: Readonly<S>) => void,
    change?:
      | { field: keyof S; install: Request }
      | { field: keyof S; accept: Request; settle(): void },
  ): boolean {
    if (preparing)
      throw new Error('An atomic snapshot update cannot reenter its owner.')
    const previous = current.value
    let state: Readonly<S>
    let requests: Map<keyof S, Request> | undefined
    const retired: Request[] = []
    preparing = true
    try {
      if (
        change &&
        'accept' in change &&
        previous.requests.get(change.field) !== change.accept
      )
        return false
      const candidate = update(previous.state)
      if (candidate === undefined || candidate === previous.state) return false
      state = ownRecord(candidate)
      for (const [field, request] of previous.requests) {
        if (Object.is(state[field], previous.state[field])) continue
        ;(requests ??= new Map(previous.requests)).delete(field)
        if (!change || !('accept' in change) || request !== change.accept)
          retired.push(request)
      }
      if (change && 'install' in change)
        (requests ??= new Map(previous.requests)).set(
          change.field,
          change.install,
        )
    } finally {
      preparing = false
    }

    // Assignment installs the state and request records before Vue can reenter.
    try {
      current.value = { state, requests: requests ?? previous.requests }
    } finally {
      if (change && 'accept' in change) change.settle()
      for (const request of retired) {
        request.supersede()
        request.abort.abort()
      }
      afterCommit?.(previous.state, state)
    }
    return true
  }

  return {
    read: () => current.value.state,
    commit: (update, afterCommit) => publish(update, afterCommit),
    latestRequest(field, provider) {
      return (input) => {
        type Result = RequestResult<S[typeof field]>
        let settle!: (outcome: UiRequestOutcome<Result>) => void
        const outcome = new Promise<UiRequestOutcome<Result>>((resolve) => {
          settle = resolve
        })
        const request: Request = {
          abort: new AbortController(),
          supersede: () => settle({ status: 'superseded' }),
        }
        const replace =
          (value: UiRequestState<typeof input, Result>) =>
          (state: Readonly<S>) => ({ ...state, [field]: Object.freeze(value) })
        function finish(
          result: Exclude<UiRequestOutcome<Result>, { status: 'superseded' }>,
        ) {
          try {
            publish(replace({ ...result, input }), undefined, {
              field,
              accept: request,
              settle: () => settle(result),
            })
          } catch (error) {
            reportObserverError(error)
          }
        }

        try {
          publish(replace({ status: 'loading', input }), undefined, {
            field,
            install: request,
          })
        } catch (error) {
          // Preparation failures are caller errors. An observer fault occurs
          // after publication and the installed request still needs to settle.
          if (
            !request.abort.signal.aborted &&
            current.value.requests.get(field) !== request
          )
            throw error
          reportObserverError(error)
        }
        if (current.value.requests.get(field) !== request) return outcome

        const ready = (result: Result) => finish({ status: 'ready', result })
        const failed = (error: unknown) =>
          finish({
            status: 'error',
            error: normalizeLoadError(error, 'UI request failed.'),
          })
        let response: Result | PromiseLike<Result>
        let then: PromiseLike<Result>['then'] | undefined
        try {
          response = provider(input, { signal: request.abort.signal })
          then = (response as PromiseLike<Result> | null | undefined)?.then
        } catch (error) {
          failed(error)
          return outcome
        }
        if (typeof then === 'function') {
          // Read a thenable's getter once and assimilate it through a native
          // promise so a provider cannot settle this run twice.
          const pending = Promise.resolve<Result>({
            then: (resolve, reject) =>
              Reflect.apply(then, response, [resolve, reject]),
          })
          void pending.then(ready, failed)
        } else ready(response as Result)
        return outcome
      }
    },
  }
}
