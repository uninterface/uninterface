import { uiBackend } from '@uninterface/backend'
import { assertUiCapabilities } from '../backend/capabilities'

export type UiTextSize = -2 | -1 | 0 | 1 | 2
export type UiTextWeight = 0 | 1 | 2

export interface UiTextStyleOptions {
  size?: UiTextSize
  weight?: UiTextWeight
  tone?: 'muted'
}

type UiTextStyleBinding = {
  'data-ui-text-size'?: UiTextSize
  'data-ui-text-weight'?: UiTextWeight
  'data-ui-text-tone'?: UiTextStyleOptions['tone']
}

export function uiTextStyle({
  size,
  weight,
  tone,
}: UiTextStyleOptions): UiTextStyleBinding {
  if (size !== undefined && ![-2, -1, 0, 1, 2].includes(size))
    throw new Error('UiTextStyle: unsupported size.')
  if (weight !== undefined && ![0, 1, 2].includes(weight))
    throw new Error('UiTextStyle: unsupported weight.')
  if (tone !== undefined && tone !== 'muted')
    throw new Error('UiTextStyle: unsupported tone.')

  const binding: UiTextStyleBinding = {}
  if (size !== undefined) binding['data-ui-text-size'] = size
  if (weight !== undefined) binding['data-ui-text-weight'] = weight
  if (tone !== undefined) binding['data-ui-text-tone'] = tone
  if (Object.keys(binding).length)
    assertUiCapabilities(uiBackend, ['text.presentation.v1'])
  return binding
}
