import type { Plugin } from 'vite'

export function createUiTypographyPlugin(options?: {
  livePreset?: { importId: string; stylesheet: string }
}): Plugin
