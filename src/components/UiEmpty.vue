<script setup lang="ts">
  import { useZComponent } from '../stacking/runtime'
  import type { UiZOrderProps } from '../stacking/authoring'
  import type { UiEmptyCause } from '../presentation/empty'
  const props = withDefaults(
    defineProps<UiZOrderProps & { cause?: UiEmptyCause }>(),
    {
      cause: 'no-data',
    },
  )
  useZComponent()
  import { computed, type VNode } from 'vue'
  import View from '@uninterface/backend/UiEmpty.vue'
  import { uiBackend } from '@uninterface/backend'
  import { assertUiCapabilities } from '../backend/capabilities'
  import { useMessages } from '../i18n/messages'
  import { useUiStrategyNode, provideStrategyView } from '../strategy/context'
  assertUiCapabilities(uiBackend, ['empty.v1'])
  provideStrategyView(useUiStrategyNode('empty'))
  const messages = useMessages()
  const label = computed(() => {
    switch (props.cause) {
      case 'no-data':
        return messages.value.emptyMessage
      case 'no-match':
        return messages.value.emptyNoMatch
      case 'error':
        return messages.value.emptyError
      default:
        throw new Error('UiEmpty: unsupported cause.')
    }
  })
  defineSlots<{
    default?(): VNode[]
    icon?(): VNode[]
    actions?(): VNode[]
  }>()
</script>
<template>
  <View :label="label">
    <template #default><slot /></template>
    <template
      v-if="$slots.icon"
      #icon
    >
      <slot name="icon" />
    </template>
    <template
      v-if="$slots.actions"
      #actions
    >
      <slot name="actions" />
    </template>
  </View>
</template>
