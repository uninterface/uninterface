<script setup lang="ts">
  import { useCheckableField } from '../controls/context'
  useCheckableField()
  import { useZComponent } from '../stacking/runtime'
  import type { UiZOrderProps } from '../stacking/authoring'
  useZComponent()

  import { useUiStrategyNode, provideStrategyView } from '../strategy/context'
  import { uiBackend } from '@uninterface/backend'
  import { assertUiCapabilities } from '../backend/capabilities'
  import View from '@uninterface/backend/UiCheckboxGroup.vue'
  import { useChoiceGroup, type ChoiceGroupProps } from './internal/choiceGroup'
  import type { UiBranchLoadErrorContext } from '../loading/load-error'
  import { useLoadError } from './internal/load-error'
  import {
    describedEditorBinding,
    fieldEditorAttributes,
  } from './internal/editorAttributes'
  import { withoutViewListeners } from './internal/view-listeners'
  defineOptions({ inheritAttrs: false })
  provideStrategyView(useUiStrategyNode('selection-editor'))
  const props = withDefaults(defineProps<UiZOrderProps & ChoiceGroupProps>(), {
    autoLoad: true,
    orientation: 'vertical',
  })
  assertUiCapabilities(uiBackend, [
    'input.checkbox-group.v1',
    'control.focus.v1',
  ])
  const { view, presentation, choose, blur, focus, messagesReady } =
    useChoiceGroup(props, true)
  const emit = defineEmits<{
    'load-error': [error: Error, context: UiBranchLoadErrorContext]
  }>()
  useLoadError<UiBranchLoadErrorContext>(
    () => props.control,
    (error, context) => emit('load-error', error, context),
  )
  defineExpose({ focus })
</script>
<template>
  <View
    v-if="messagesReady"
    ref="view"
    v-bind="{
      ...withoutViewListeners(
        fieldEditorAttributes($attrs, ['role', 'tabindex']),
        ['choose', 'blur'],
      ),
      ...presentation,
    }"
    :binding="describedEditorBinding(presentation.binding, $attrs)"
    @choose="choose"
    @blur="blur"
  />
</template>
