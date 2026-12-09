export interface UiTypographyProfile {
  mode?: 'override' | 'preset'
  text?: readonly string[]
  monospace?: readonly string[]
  languages?: Readonly<
    Record<
      string,
      Partial<
        Record<
          'text' | 'monospace',
          readonly string[] | { before: string; families: readonly string[] }
        >
      >
    >
  >
}

export function createUiTypographyCss(profile: UiTypographyProfile): string
