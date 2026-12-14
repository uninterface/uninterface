/** The producer publishes accepted state and owns pending work and recovery. */
export interface UiToggleButtonBinding {
  readonly target: 'toggleButton'
  readonly value: boolean
  readonly disabled: boolean
  readonly loading: boolean
  readonly activate: (next: boolean) => void | Promise<void>
}
