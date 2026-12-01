import { uiBackend } from '@uninterface/backend'
import { assertUiCapabilities } from '../backend/capabilities'

export type UiTextSize = -2 | -1 | 0 | 1 | 2
export type UiTextWeight = 0 | 1 | 2

export interface UiTextStyleOptions {
  size?: UiTextSize
  weight?: UiTextWeight
  tone?: 'muted'
  maxLines?: number
}

type UiTextStyleBinding = {
  'data-ui-text-size'?: UiTextSize
  'data-ui-text-weight'?: UiTextWeight
  'data-ui-text-tone'?: UiTextStyleOptions['tone']
  'data-ui-text-clamp'?: ''
  style?: { '--uninterface-text-max-lines': number }
}

export function uiTextStyle({
  size,
  weight,
  tone,
  maxLines,
}: UiTextStyleOptions): UiTextStyleBinding {
  if (size !== undefined && ![-2, -1, 0, 1, 2].includes(size))
    throw new Error('UiTextStyle: unsupported size.')
  if (weight !== undefined && ![0, 1, 2].includes(weight))
    throw new Error('UiTextStyle: unsupported weight.')
  if (tone !== undefined && tone !== 'muted')
    throw new Error('UiTextStyle: unsupported tone.')
  if (
    maxLines !== undefined &&
    (!Number.isSafeInteger(maxLines) || maxLines < 1)
  )
    throw new Error('UiTextStyle: maxLines must be a positive safe integer.')

  const binding: UiTextStyleBinding = {}
  if (size !== undefined) binding['data-ui-text-size'] = size
  if (weight !== undefined) binding['data-ui-text-weight'] = weight
  if (tone !== undefined) binding['data-ui-text-tone'] = tone
  if (maxLines !== undefined) {
    binding['data-ui-text-clamp'] = ''
    binding.style = { '--uninterface-text-max-lines': maxLines }
  }
  if (Object.keys(binding).length)
    assertUiCapabilities(uiBackend, ['text.presentation.v1'])
  return binding
}
