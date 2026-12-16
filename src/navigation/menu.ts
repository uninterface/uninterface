import {
  prepareLifetime,
  type UiLifetimeParticipation,
} from '../controls/participation'
import {
  createUiAtomicSnapshot,
  reportObserverError,
} from '../state/atomic-snapshot'
import { requireUiText, type UiTextSource } from '../text/source'
import {
  computed,
  effectScope,
  nextTick,
  ref,
  toValue,
  watch,
  type MaybeRefOrGetter,
} from 'vue'
import type { UiEntryControl } from '../entries/control'
import type { UiEntry } from '../entries/types'
import type {
  UiBreadcrumbItem,
  UiBreadcrumbLoadErrorContext,
  UiBreadcrumbsBinding,
  UiLinkBinding,
  UiNavigationControl,
} from './control'
import {
  createLoadErrorListeners,
  normalizeLoadError,
  type UiLoadErrorHandler,
} from '../loading/load-error'

export type UiNavigationResult =
  | { status: 'completed' | 'unchanged' | 'blocked' | 'cancelled' }
  | { status: 'failed'; error: unknown }
export interface UiNavigationDriver {
  readonly current: MaybeRefOrGetter<string | undefined>
  href?(key: string): string | undefined
  navigate(
    key: string,
    context: { signal: AbortSignal },
  ): UiNavigationResult | Promise<UiNavigationResult>
}
export type UiNavigationStatus =
  | 'idle'
  | 'loading'
  | 'ready'
  | 'missing'
  | 'error'
export type UiNavMenuPresentation =
  | 'horizontal'
  | 'vertical-tree'
  | 'vertical-popup'
  | 'icon-popup'
export interface UiNavigationCrumb {
  key: string
  label: UiTextSource
  destination?: string
}
export type UiNavigationMenuOptions =
  UiLifetimeParticipation<UiNavigationMenuControl> & {
    driver: UiNavigationDriver
    resolvePath?(
      key: string,
      context: { signal: AbortSignal },
    ): readonly string[] | undefined | Promise<readonly string[] | undefined>
    resolveBreadcrumbs?(
      key: string,
      context: { signal: AbortSignal },
    ): readonly UiNavigationCrumb[] | Promise<readonly UiNavigationCrumb[]>
  }
export interface UiNavMenuBinding {
  readonly control: UiEntryControl
  readonly currentKey: string | undefined
  readonly currentPath: readonly string[]
  readonly status: UiNavigationStatus
  readonly disabled: boolean
  onLoadError: UiEntryControl['onLoadError']
  href(key: string): string | undefined
  request(key: string, event?: MouseEvent): Promise<UiNavigationResult>
  retry(): Promise<void>
}
export interface UiNavigationMenuControl extends UiNavigationControl {
  onLoadError(
    handler: UiLoadErrorHandler<UiBreadcrumbLoadErrorContext>,
  ): () => void
  readonly bindings: UiNavigationControl['bindings'] & {
    readonly navMenu: UiNavMenuBinding
    readonly breadcrumbs: UiBreadcrumbsBinding & {
      readonly error: Error | null
      onLoadError(
        handler: UiLoadErrorHandler<UiBreadcrumbLoadErrorContext>,
      ): () => void
    }
  }
}

/** Find only known entries: never search an unloaded branch by fetching it. */
export function navigationPath(
  control: UiEntryControl,
  key: string,
): string[] | undefined {
  function visit(
    entries: readonly UiEntry[],
    parents: string[],
  ): string[] | undefined {
    for (const entry of entries) {
      if (entry.kind === 'group') {
        const found = visit(entry.entries, parents)
        if (found) return found
      } else if (entry.kind === 'submenu') {
        const found = visit(control.collection(entry.key).entries, [
          ...parents,
          entry.key,
        ])
        if (found) return found
      } else if (entry.kind !== 'separator' && entry.key === key)
        return [...parents, key]
    }
  }
  return visit(control.collection().entries, [])
}
function findIn(entries: readonly UiEntry[], key: string): UiEntry | undefined {
  for (const entry of entries) {
    if (entry.key === key) return entry
    if (entry.kind === 'group') {
      const found = findIn(entry.entries, key)
      if (found) return found
    }
  }
}
export function createMenuNavigationControl(
  control: UiEntryControl,
  options: UiNavigationMenuOptions,
): UiNavigationMenuControl {
  const participation = prepareLifetime<UiNavigationMenuControl>(options)
  const scope = effectScope(true)
  const current = computed(() => toValue(options.driver.current))
  const errors = createLoadErrorListeners<UiBreadcrumbLoadErrorContext>()
  const retryVersion = ref(0)
  type Attempt = {
    abort: AbortController
    done: Promise<void>
    finish(): void
  }
  function retire(attempt: Attempt | undefined) {
    if (!attempt) return
    attempt.finish()
    attempt.abort.abort()
  }
  type Metadata = {
    key: string | undefined
    source?: readonly (readonly UiEntry[])[]
    version?: number
    status: UiNavigationStatus
    path: readonly string[]
    crumbs?: readonly UiNavigationCrumb[]
    error: Error | null
    attempt?: Attempt
    done?: Promise<void>
  }
  const emptyPath: readonly string[] = Object.freeze([])
  const empty = (key: string | undefined): Metadata => ({
    key,
    status: key === undefined ? 'idle' : 'loading',
    path: emptyPath,
    error: null,
  })
  const snapshot = createUiAtomicSnapshot<{
    disposed: boolean
    request?: AbortController
    metadata: Metadata
  }>({ disposed: false, metadata: empty(undefined) })
  const disposed = () => snapshot.read().disposed
  let resolvedHint: { key: string; route: readonly string[] } | undefined
  const cache = new Map<string, UiLinkBinding>()
  function href(key: string) {
    if (disposed()) return undefined
    const item = control.find(key)
    return (
      options.driver.href?.(key) ??
      (item && 'href' in item ? item.href : undefined)
    )
  }
  async function navigate(
    key: string,
    event?: MouseEvent,
  ): Promise<UiNavigationResult> {
    if (
      event &&
      (event.button !== 0 ||
        event.ctrlKey ||
        event.metaKey ||
        event.shiftKey ||
        event.altKey)
    )
      return { status: 'unchanged' }
    // Must happen synchronously, before an asynchronous guard or driver request.
    event?.preventDefault()
    if (disposed()) return { status: 'blocked' }
    const item = control.find(key)
    if (
      item &&
      (item.kind === 'group' ||
        item.kind === 'submenu' ||
        item.kind === 'separator' ||
        item.disabled)
    )
      return { status: 'blocked' }
    const active = new AbortController()
    const owns = () => !disposed() && snapshot.read().request === active
    try {
      try {
        snapshot.commit(
          (value) =>
            value.disposed ? undefined : { ...value, request: active },
          (previous) => previous.request?.abort(),
        )
      } catch (error) {
        reportObserverError(error)
      }
      if (!owns()) return { status: 'cancelled' }
      const result = await options.driver.navigate(key, {
        signal: active.signal,
      })
      return owns() ? result : { status: 'cancelled' }
    } catch (error) {
      return owns() ? { status: 'failed', error } : { status: 'cancelled' }
    } finally {
      try {
        snapshot.commit((value) =>
          value.request === active
            ? { ...value, request: undefined }
            : undefined,
        )
      } catch (error) {
        reportObserverError(error)
      }
    }
  }
  function link(key: string): UiLinkBinding {
    let binding = cache.get(key)
    if (!binding) {
      binding = {
        get href() {
          return href(key)
        },
        get current() {
          return !disposed() && current.value === key
        },
        get disabled() {
          if (disposed()) return true
          const item = control.find(key)
          return Boolean(item && 'disabled' in item && item.disabled)
        },
        request(event) {
          void navigate(key, event)
        },
      }
      cache.set(key, binding)
    }
    return binding
  }
  // Changes to loaded collections invalidate derived metadata without fetching
  // unrelated branches. Loading is deduplicated by the borrowed entry control.
  const knownPath = computed(() =>
    current.value === undefined
      ? undefined
      : navigationPath(control, current.value),
  )
  const sourceSignature = computed(() => {
    const root = control.collection()
    const known = knownPath.value ?? []
    return [
      root.entries,
      ...known.slice(0, -1).flatMap((key) => {
        try {
          const branch = control.collection(key)
          return [branch.entries]
        } catch {
          return []
        }
      }),
    ]
  })
  // Source and location can advance before the scheduled resolver runs.
  const matches = (record: Metadata) =>
    record.key === current.value &&
    record.source === sourceSignature.value &&
    record.version === retryVersion.value
  function metadata() {
    const record = snapshot.read().metadata
    return disposed() || matches(record) ? record : empty(current.value)
  }
  scope.run(() => {
    watch(
      [current, retryVersion, sourceSignature],
      ([key, version, source], previous) => {
        if (disposed()) return
        const abort = new AbortController()
        let done!: () => void
        const finished = new Promise<void>((resolve) => {
          done = resolve
        })
        const attempt: Attempt = { abort, done: finished, finish: done }
        const initial = {
          ...empty(key),
          version,
          source,
          attempt,
          done: attempt.done,
        }
        const alive = () =>
          !disposed() &&
          matches(initial) &&
          snapshot.read().metadata.attempt === attempt
        const publish = (metadata: Metadata) => {
          try {
            snapshot.commit((value) => ({ ...value, metadata }))
          } catch (error) {
            reportObserverError(error)
          }
        }
        function fail(thrown: unknown, notify = true) {
          if (!alive()) return
          const error = normalizeLoadError(
            thrown,
            'Location information could not be loaded.',
          )
          if (!alive()) return
          const failed: Metadata = {
            ...initial,
            attempt: undefined,
            error,
            status: 'error',
          }
          publish(failed)
          if (
            notify &&
            !disposed() &&
            matches(failed) &&
            snapshot.read().metadata === failed
          )
            errors.publish(error, Object.freeze({ locationKey: key! }))
        }
        try {
          snapshot.commit(
            (value) => ({
              ...value,
              metadata:
                key === undefined
                  ? { ...initial, attempt: undefined }
                  : initial,
            }),
            (old) => retire(old.metadata.attempt),
          )
        } catch (error) {
          reportObserverError(error)
        }
        const retrying = version !== previous?.[1] && version > 0
        async function readEntries(parentKey?: string) {
          if (!alive()) return false
          const collection = control.collection(parentKey)
          if (collection.status === 'error' && !retrying) {
            fail(collection.error, false)
            return false
          }
          try {
            await (collection.status === 'error'
              ? control.refresh(parentKey)
              : control.load(parentKey))
          } catch (error) {
            // The entry owner publishes this attempt. Expose the location's
            // resulting status without publishing the same failure again.
            fail(error, false)
            return false
          }
          if (!alive()) return false
          if (collection.status === 'error') {
            fail(collection.error, false)
            return false
          }
          return true
        }
        void (async () => {
          try {
            if (
              key === undefined ||
              !alive() ||
              !(await readEntries()) ||
              !alive()
            )
              return
            let route =
              navigationPath(control, key) ??
              (!options.resolvePath && resolvedHint?.key === key
                ? [...resolvedHint.route]
                : undefined)
            if (!route && options.resolvePath)
              route = (
                await options.resolvePath(key, { signal: abort.signal })
              )?.slice()
            if (!alive()) return
            if (route) {
              if (
                !Array.isArray(route) ||
                route.some((part) => typeof part !== 'string' || !part) ||
                !route.length ||
                route.at(-1) !== key ||
                new Set(route).size !== route.length
              )
                throw new Error('Invalid navigation path.')
              let entries = control.collection().entries
              for (let i = 0; i < route.length; i++) {
                const item = findIn(entries, route[i])
                if (
                  !item ||
                  (i === route.length - 1
                    ? item.kind && item.kind !== 'item'
                    : item.kind !== 'submenu')
                )
                  throw new Error(
                    'Navigation path does not match the entry hierarchy.',
                  )
                if (i < route.length - 1) {
                  if (!(await readEntries(item.key)) || !alive()) return
                  const branch = control.collection(item.key)
                  entries = branch.entries
                }
              }
            }
            const crumbs = options.resolveBreadcrumbs
              ? await options.resolveBreadcrumbs(key, { signal: abort.signal })
              : undefined
            if (!alive()) return
            if (options.resolveBreadcrumbs && !Array.isArray(crumbs))
              throw new Error('Invalid breadcrumb trail.')
            if (crumbs) {
              if (
                !crumbs.length ||
                new Set(crumbs.map((item) => item.key)).size !==
                  crumbs.length ||
                (crumbs.at(-1)?.destination !== undefined &&
                  crumbs.at(-1)?.destination !== key)
              )
                throw new Error('Invalid breadcrumb trail.')
              for (const item of crumbs) {
                if (!alive()) return
                if (
                  typeof item.key !== 'string' ||
                  !item.key ||
                  (item.destination !== undefined &&
                    (typeof item.destination !== 'string' || !item.destination))
                )
                  throw new Error('Invalid breadcrumb trail.')
                requireUiText(item.label, 'Invalid breadcrumb trail.')
              }
            } else if (route) {
              for (const entry of route) {
                if (!alive()) return
                const item = control.find(entry)
                if (item && 'label' in item)
                  requireUiText(item.label, 'Invalid breadcrumb trail.')
              }
            }
            if (!alive()) return
            if (route) resolvedHint = { key, route: [...route] }
            publish({
              ...initial,
              attempt: undefined,
              status: route || crumbs ? 'ready' : 'missing',
              path: route ? Object.freeze(route) : emptyPath,
              crumbs,
            })
          } catch (error) {
            fail(error)
          } finally {
            done()
          }
        })().catch(reportObserverError)
      },
      { immediate: true },
    )
  })
  async function retry() {
    if (disposed()) return
    retryVersion.value++
    // Watch is synchronous with the next Vue flush; await the current generation.
    await nextTick()
    for (;;) {
      const generation = snapshot.read().metadata.done
      await generation
      await nextTick()
      if (disposed() || generation === snapshot.read().metadata.done) return
    }
  }
  const items = computed<readonly UiBreadcrumbItem[]>(() => {
    const record = metadata()
    if (record.status !== 'ready') return []
    const owns = () => metadata() === record
    const trail: UiBreadcrumbItem[] = []
    try {
      for (const crumb of record.crumbs ?? record.path) {
        if (!owns()) return []
        if (typeof crumb !== 'string') {
          trail.push({
            key: crumb.key,
            label: requireUiText(crumb.label, 'Invalid breadcrumb trail.'),
            binding:
              crumb.destination === undefined
                ? undefined
                : link(crumb.destination),
          })
        } else {
          const item = control.find(crumb)
          if (item && 'label' in item)
            trail.push({
              key: crumb,
              label: requireUiText(item.label, 'Invalid breadcrumb trail.'),
              binding: item.kind === 'submenu' ? undefined : link(crumb),
            })
        }
      }
    } catch (error) {
      if (owns()) throw error
      return []
    }
    return owns() ? trail : []
  })
  const breadcrumbs: UiNavigationMenuControl['bindings']['breadcrumbs'] = {
    onLoadError: errors.subscribe,
    get error() {
      return metadata().error
    },
    get items() {
      return items.value
    },
    get status() {
      return metadata().status
    },
    retry,
  }
  const navigation: UiNavigationMenuControl = {
    onLoadError: errors.subscribe,
    bindings: {
      link,
      breadcrumbs,
      navMenu: {
        control,
        onLoadError: (handler) => control.onLoadError(handler),
        get currentKey() {
          return disposed() ? undefined : current.value
        },
        get currentPath() {
          return metadata().path
        },
        get status() {
          return metadata().status
        },
        get disabled() {
          return disposed()
        },
        href,
        request: navigate,
        retry,
      },
    },
    dispose() {
      if (participation?.beginDisposal() === false) return
      try {
        // The application's driver may already be unavailable. Retire both
        // requests from our snapshot without consulting the location source.
        snapshot.commit(
          (value) =>
            value.disposed
              ? undefined
              : {
                  disposed: true,
                  metadata: empty(undefined),
                },
          (old) => {
            retire(old.metadata.attempt)
            old.request?.abort()
          },
        )
      } finally {
        scope.stop()
        errors.clear()
      }
    },
  }
  participation?.connect(navigation)
  return navigation
}
