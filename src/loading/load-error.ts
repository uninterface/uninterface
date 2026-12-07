export function normalizeLoadError(error: unknown, message: string): Error {
  return error instanceof Error ? error : new Error(message, { cause: error })
}
