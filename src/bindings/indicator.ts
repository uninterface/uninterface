import type { UiThemeColor } from '../presentation/theme'

/** Read-only presentation state from any indicator binding producer. */
export interface UiIndicatorBinding {
  readonly target: 'indicator'
  readonly visible: boolean
  readonly count?: number
  readonly label?: string
  readonly color?: UiThemeColor
}
