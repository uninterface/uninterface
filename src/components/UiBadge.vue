<script setup lang="ts">
  import { useZComponent } from '../stacking/runtime'
  import type { UiZOrderProps } from '../stacking/authoring'
  useZComponent()

  import View from '@uninterface/backend/UiBadge.vue'
  import { uiBackend } from '@uninterface/backend'
  import { assertUiCapabilities } from '../backend/capabilities'
  import type { UiBadgeVariant } from '../presentation/badge'
  import { assertThemeColor, type UiThemeColor } from '../presentation/theme'
  import { useUiStrategyNode, provideStrategyView } from '../strategy/context'
  import { withoutTargetAttributes } from './internal/view-listeners'
  defineOptions({ inheritAttrs: false })
  const props = withDefaults(
    defineProps<
      UiZOrderProps & { color?: UiThemeColor; variant?: UiBadgeVariant }
    >(),
    {
      color: 'secondary',
    },
  )
  provideStrategyView(useUiStrategyNode('badge'))
  // Validate while rendering so a handled error cannot forward rejected props.
  function resolvePresentation() {
    const { color, variant } = props
    if (
      variant !== undefined &&
      !['filled', 'soft', 'outline'].includes(variant)
    )
      throw new Error(`UiBadge: unsupported variant "${variant}".`)
    const capability =
      variant !== undefined || uiBackend.capabilities.includes('badge.v2')
        ? 'badge.v2'
        : 'badge.v1'
    assertUiCapabilities(uiBackend, [capability])
    assertThemeColor(uiBackend, color)
    return { color, variant }
  }
</script>
<template>
  <View
    v-bind="{
      ...withoutTargetAttributes($attrs, [
        'role',
        'tabindex',
        'accesskey',
        'aria-disabled',
        'aria-pressed',
        'aria-checked',
      ]),
      ...resolvePresentation(),
    }"
  >
    <slot />
  </View>
</template>
