import { inButtonGroup } from './buttonHost'
import type { UiCollectionActionVariant } from '../collection/action-variant'
import type { UiButtonVariant } from '../presentation/button'
import { Comment, computed, inject, useAttrs, useSlots, isVNode } from 'vue'
import { buttonDefaultVariantKey } from '../presentation/buttonDefaults'
import { useUiStrategy } from '../strategy/context'
import {
  uiButtonVariantQuery,
  uiButtonWidthQuery,
  uiCollectionActionVariantQuery,
} from '../strategy/common'
import type { UiButtonViewProps, UiToggleButtonViewProps } from './index'

/** Shared button intent; backend views own native markup, layout and treatment. */
export function useUiButtonPresentation(
  props: UiButtonViewProps,
  defaults: { collectionActionVariant: UiCollectionActionVariant } = {
    collectionActionVariant: 'bordered',
  },
) {
  const slots = useSlots()
  const defaultVariant = inject(buttonDefaultVariantKey, undefined)
  const preference = useUiStrategy(uiButtonVariantQuery, [
    'filled',
    'outline',
    'neutral',
    'soft',
    'text',
    'icon',
  ])
  const collectionPreference = useUiStrategy(uiCollectionActionVariantQuery, [
    'bordered',
    'soft',
    'text',
  ])
  const requested = computed(
    () =>
      props.variant ??
      (props.collectionAction ? collectionVariant() : undefined) ??
      (preference.value.status === 'answered'
        ? preference.value.value
        : props.frame?.owner === 'parent'
          ? 'text'
          : defaultVariant),
  )
  function collectionVariant(): UiButtonVariant {
    const bordered = props.collectionAction!.defaultVariant
    const surface = (value: UiCollectionActionVariant): UiButtonVariant =>
      value === 'bordered' ? bordered : value
    const fallback = surface(defaults.collectionActionVariant)
    const specific =
      collectionPreference.value.status === 'answered'
        ? surface(collectionPreference.value.value)
        : undefined
    const general =
      preference.value.status === 'answered'
        ? preference.value.value === 'icon'
          ? undefined
          : preference.value.value
        : undefined
    if (
      collectionPreference.value.status === 'unanswered' &&
      collectionPreference.value.reason === 'no-agreement'
    )
      return fallback
    if (
      preference.value.status === 'unanswered' &&
      preference.value.reason === 'no-agreement'
    )
      return fallback
    return specific && general && specific !== general
      ? fallback
      : (specific ?? general ?? fallback)
  }
  // These functions run during render so changing slots/text are not cached.
  const variant = () =>
    requested.value === 'icon' && !slots.icon ? 'text' : requested.value
  const iconOnly = () =>
    props.collectionAction?.iconOnly ?? variant() === 'icon'
  return { variant, iconOnly, ...useButtonContent(props, iconOnly) }
}

/** Toggles share content sizing and hints, without querying action treatments. */
export function useUiToggleButtonPresentation(props: UiToggleButtonViewProps) {
  const attrs = useAttrs()
  const { width, hint } = useButtonContent(props, () => props.iconOnly)
  // HTML buttons have no native readonly state.
  // https://html.spec.whatwg.org/multipage/form-elements.html#the-button-element
  //
  // The WAI-ARIA APG button pattern uses aria-pressed for toggle state.
  // https://www.w3.org/WAI/ARIA/apg/patterns/button/
  //
  // Uninterface treats read-only toggles as display-only indicators.
  // Preserve their pressed state, expose aria-disabled and skip them in
  // sequential keyboard navigation.
  function targetAttrs() {
    return {
      ...attrs,
      title: hint(),
      disabled: props.disabled,
      'aria-busy': props.loading || undefined,
      'data-ui-button-variant': props.iconOnly ? 'icon' : undefined,
      ...(props.readonly
        ? { 'aria-disabled': true, 'data-ui-readonly': true, tabindex: -1 }
        : {}),
    }
  }
  return { width, targetAttrs }
}

function useButtonContent(
  props: UiButtonViewProps | UiToggleButtonViewProps,
  iconOnly: () => boolean,
) {
  const slots = useSlots()
  const attrs = useAttrs()
  const grouped = inButtonGroup()
  const widthPreference = useUiStrategy(uiButtonWidthQuery, ['content', 'full'])
  const hint = () =>
    (typeof attrs.title === 'string' ? attrs.title : undefined) ??
    (iconOnly()
      ? text(slots.default?.() ?? []).trim() ||
        (typeof attrs['aria-label'] === 'string'
          ? attrs['aria-label']
          : undefined)
      : undefined)
  const width = () =>
    grouped || iconOnly() || props.frame?.owner === 'parent'
      ? undefined
      : widthPreference.value.status === 'answered'
        ? widthPreference.value.value
        : undefined
  return { hint, width }
}

function text(nodes: readonly unknown[]): string {
  return nodes
    .map((node) => {
      if (typeof node === 'string' || typeof node === 'number')
        return String(node)
      if (!isVNode(node) || node.type === Comment) return ''
      return typeof node.children === 'string'
        ? node.children
        : Array.isArray(node.children)
          ? text(node.children)
          : ''
    })
    .join('')
}
