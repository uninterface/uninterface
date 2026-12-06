import { mergeProps } from 'vue'

export function editorAttributes(attributes: Record<string, unknown>) {
  const { onBlur, onBlurOnce, ...native } = attributes
  // Keep caller listeners in fallthrough when the view declares blur for
  // field validation. Vue resolves the explicit DOM event name to "blur".
  return mergeProps(native, { 'on:blur': onBlur, 'on:blurOnce': onBlurOnce })
}
