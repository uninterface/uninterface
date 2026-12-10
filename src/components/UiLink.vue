<script setup lang="ts">
  import { useZComponent } from '../stacking/runtime'
  import type { UiZOrderProps } from '../stacking/authoring'
  useZComponent()

  import { computed, useAttrs, type ObjectDirective } from 'vue'
  import View from '@uninterface/backend/UiLink.vue'
  import { uiBackend } from '@uninterface/backend'
  import { assertUiCapabilities } from '../backend/capabilities'
  import { assertThemeColor, type UiThemeColor } from '../presentation/theme'
  import type { UiLinkBinding } from '../navigation/control'
  import { linkActivationAttributes } from '../navigation/linkActivation'
  import { useUiStrategyNode, provideStrategyView } from '../strategy/context'
  import { provideUiLinkState } from '../navigation/linkState'
  import { focusUiTarget } from '../backend/focus'
  import { uiTargetAttributeName } from '../backend/targetAttributes'
  defineOptions({ inheritAttrs: false })
  const props = defineProps<
    UiZOrderProps & {
      href?: string
      binding?: UiLinkBinding
      color?: UiThemeColor
      disabled?: boolean
      presentation?: 'unstyled'
    }
  >()
  const attrs = useAttrs()
  // HTML permits these attributes on an anchor only when it has a destination.
  // https://html.spec.whatwg.org/multipage/text-level-semantics.html#the-a-element
  const destinationAttributes = new Set([
    'target',
    'download',
    'ping',
    'rel',
    'hreflang',
    'type',
    'referrerpolicy',
  ])
  function linkAttrs() {
    const hasDestination = activeHref.value !== undefined
    const forwarded: Record<string, unknown> = Object.create(null)
    for (const [name, value] of Object.entries(attrs)) {
      const attribute = uiTargetAttributeName(name)
      const isDestinationAttribute = destinationAttributes.has(attribute)
      if (
        ['aria-disabled', 'role', 'href', 'tabindex'].includes(attribute) ||
        (props.binding && attribute === 'aria-current') ||
        (!hasDestination && isDestinationAttribute)
      )
        continue

      // Forward recognized HTML attributes under their native names.
      forwarded[
        isDestinationAttribute || attribute === 'aria-current'
          ? attribute
          : name
      ] = value
    }
    return forwarded
  }
  provideStrategyView(useUiStrategyNode('link'))
  // Validate in the render path so a handled error cannot forward rejected props.
  function viewProps() {
    if (props.href !== undefined && props.binding)
      throw new Error('UiLink accepts href or binding, not both.')
    if (props.color) assertThemeColor(uiBackend, props.color)
    if (props.presentation !== undefined && props.presentation !== 'unstyled')
      throw new Error('UiLink: unsupported presentation.')
    assertUiCapabilities(uiBackend, [
      props.presentation || uiBackend.capabilities.includes('link.v2')
        ? 'link.v2'
        : 'link.v1',
    ])
    return {
      ...linkActivationAttributes(
        linkAttrs(),
        () => disabled.value,
        () => props.binding,
      ),
      href: activeHref.value,
      color: props.color,
      unstyled: props.presentation === 'unstyled' || undefined,
    }
  }
  const disabled = computed(() =>
    Boolean(props.disabled || props.binding?.disabled),
  )
  const destination = computed(() => props.binding?.href ?? props.href)
  const buttonRole = computed(() =>
    Boolean(props.binding && props.binding.href === undefined),
  )
  function tabIndex() {
    if (buttonRole.value) return disabled.value ? -1 : 0
    const authored = Object.entries(attrs).find(
      ([name, value]) =>
        uiTargetAttributeName(name) === 'tabindex' && value != null,
    )?.[1]
    return (
      (authored as number | string | undefined) ??
      (disabled.value ? -1 : undefined)
    )
  }
  const activeHref = computed(() =>
    disabled.value || buttonRole.value ? undefined : destination.value,
  )
  const role = computed(() => {
    if (buttonRole.value) return 'button'
    // An anchor loses its implicit link role when href is removed.
    // https://www.w3.org/TR/html-aria/#el-a-no-href
    return disabled.value && destination.value !== undefined
      ? 'link'
      : undefined
  })
  const current = computed(() => {
    if (props.binding) return props.binding.current
    const forwarded = linkAttrs()
    // Track fallthrough changes even when the attribute is initially absent.
    const value = Object.hasOwn(forwarded, 'aria-current')
      ? forwarded['aria-current']
      : attrs['aria-current']
    return (
      value === true ||
      (typeof value === 'string' && value !== '' && value !== 'false')
    )
  })
  const target = provideUiLinkState(
    () => current.value,
    () => disabled.value,
    () => buttonRole.value,
  )
  const vLinkTarget: ObjectDirective<HTMLElement> = {
    mounted(element) {
      target.value = element
    },
    beforeUnmount(element) {
      if (target.value === element) target.value = undefined
    },
  }
  defineExpose({
    focus: () =>
      focusUiTarget(
        () => target.value,
        () => disabled.value,
      ),
  })
</script>
<template>
  <View
    v-link-target
    v-bind="viewProps()"
    :role="role"
    :tabindex="tabIndex()"
    @keydown="
      (event: KeyboardEvent) => {
        if (
          buttonRole &&
          !disabled &&
          (event.key === 'Enter' || event.key === ' ')
        ) {
          event.preventDefault()
          ;(event.currentTarget as HTMLElement).click()
        }
      }
    "
    :disabled="disabled"
    :current="binding?.current ?? false"
  >
    <template
      v-if="$slots.icon"
      #icon
    >
      <slot name="icon" />
    </template>
    <slot />
  </View>
</template>
