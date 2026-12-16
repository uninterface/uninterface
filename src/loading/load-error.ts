export interface UiBranchLoadErrorContext {
  readonly parentKey?: string
}

export interface UiSearchLoadErrorContext {
  readonly query: string
}

export type UiLoadErrorHandler<C> = (error: Error, context: C) => void

export function normalizeLoadError(error: unknown, message: string): Error {
  try {
    if (error instanceof Error) return error
  } catch {
    // A revoked proxy can throw during the prototype check. Preserve the
    // original value without inspecting it again, even during final cleanup.
  }
  return new Error(message, { cause: error })
}

export function createLoadErrorListeners<C>() {
  const listeners = new Set<UiLoadErrorHandler<C>>()
  return {
    subscribe(handler: UiLoadErrorHandler<C>): () => void {
      listeners.add(handler)
      return () => {
        listeners.delete(handler)
      }
    },
    publish(error: Error, context: C) {
      for (const handler of [...listeners]) {
        if (!listeners.has(handler)) continue
        try {
          handler(error, context)
        } catch (listenerError) {
          // A failed observer must not change the source outcome or block other observers.
          if (typeof globalThis.reportError === 'function')
            globalThis.reportError(listenerError)
          else console.error(listenerError)
        }
      }
    },
    clear: () => listeners.clear(),
  }
}
