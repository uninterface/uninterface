import { mergeProps, type InjectionKey } from 'vue'
import { withoutTargetAttributes, withoutViewListeners } from './view-listeners'
import type { UiControlViewBinding } from '../../backend'

export const textEditorRoleKey: InjectionKey<'spinbutton'> = Symbol()

const fieldAttributes = [
  'id',
  'disabled',
  'aria-disabled',
  'aria-busy',
  'aria-invalid',
  'aria-required',
  'aria-describedby',
]

export function describedEditorBinding(
  binding: UiControlViewBinding,
  attrs: Record<string, unknown>,
): UiControlViewBinding {
  const ids = new Set(
    [
      binding.describedBy,
      attrs['aria-describedby'],
      attrs['^aria-describedby'],
      attrs['.aria-describedby'],
    ].flatMap((value) =>
      typeof value === 'string' ? (value.match(/\S+/g) ?? []) : [],
    ),
  )
  return { ...binding, describedBy: [...ids].join(' ') || undefined }
}

export function fieldEditorAttributes(
  attrs: Record<string, unknown>,
  additionallyReserved: readonly string[] = [],
) {
  return withoutTargetAttributes(attrs, [
    ...fieldAttributes,
    ...additionallyReserved,
  ])
}

export function pickerAttributes(attrs: Record<string, unknown>) {
  return editorAttributes(
    fieldEditorAttributes(attrs, [
      'role',
      'aria-expanded',
      'aria-controls',
      'aria-activedescendant',
      'aria-haspopup',
      'aria-autocomplete',
      'aria-multiselectable',
      'multiple',
      'value',
    ]),
  )
}

export function editorAttributes(
  attributes: Record<string, unknown>,
  reserved: readonly string[] = ['update', 'clear', 'request-load', 'choose'],
) {
  const { onBlur, onBlurOnce, ...native } = withoutViewListeners(
    attributes,
    reserved,
  )
  // Keep caller listeners in fallthrough when the view declares blur for
  // field validation. Vue resolves the explicit DOM event name to "blur".
  return mergeProps(native, { 'on:blur': onBlur, 'on:blurOnce': onBlurOnce })
}
