<script setup lang="ts">
  import { uiBackend } from '@uninterface/backend'
  import View from '@uninterface/backend/UiButtonGroup.vue'
  import { assertUiCapabilities } from '../backend/capabilities'
  import { uiNativeAttributes } from '../backend/targetAttributes'
  import type { UiZOrderProps } from '../stacking/authoring'
  import { useZComponent } from '../stacking/runtime'
  import { useUiStrategyNode } from '../strategy/context'
  import { withoutTargetAttributes } from './internal/view-listeners'

  defineOptions({ inheritAttrs: false })
  const props = withDefaults(
    defineProps<
      UiZOrderProps & {
        'aria-label': string
        orientation?: 'horizontal' | 'vertical'
      }
    >(),
    { orientation: 'horizontal' },
  )
  useZComponent()
  useUiStrategyNode('button-group')
  assertUiCapabilities(uiBackend, ['button.group.v1'])

  function groupAttributes(attrs: Record<string, unknown>) {
    // Vue camelizes the declared HTML attribute on the runtime props object.
    const { ariaLabel } = props as unknown as { ariaLabel: string }
    const { orientation } = props
    if (typeof ariaLabel !== 'string' || !ariaLabel.trim())
      throw new Error('UiButtonGroup requires a nonempty aria-label.')
    if (orientation !== 'horizontal' && orientation !== 'vertical')
      throw new Error(
        'UiButtonGroup requires horizontal or vertical orientation.',
      )
    return {
      ...withoutTargetAttributes(uiNativeAttributes(attrs, 'root'), [
        'role',
        'tabindex',
        'aria-labelledby',
        'aria-orientation',
      ]),
      'aria-label': ariaLabel,
      orientation,
    }
  }
</script>
<template>
  <View v-bind="groupAttributes($attrs)">
    <slot />
  </View>
</template>
