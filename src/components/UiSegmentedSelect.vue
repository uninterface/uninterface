<script setup lang="ts">
  import { computed } from 'vue'
  import { assertThemeColor } from '../presentation/theme'
  import type { UiSegmentedSelectViewProps } from '../backend'
  import { useZComponent } from '../stacking/runtime'
  import type { UiZOrderProps } from '../stacking/authoring'
  useZComponent()

  import { useUiStrategyNode, provideStrategyView } from '../strategy/context'
  import { uiBackend } from '@uninterface/backend'
  import { assertUiCapabilities } from '../backend/capabilities'
  import View from '@uninterface/backend/UiSegmentedSelect.vue'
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
    orientation: 'horizontal',
  })
  assertUiCapabilities(uiBackend, [
    'input.segmented-select.v2',
    'control.focus.v1',
  ])
  const { view, presentation, choose, blur, focus, messagesReady, candidates } =
    useChoiceGroup(props, false, 'single')
  // Validate every published item here so other entry consumers do not
  // acquire a dependency on segmented colors or the installed palette.
  const segments = computed<UiSegmentedSelectViewProps['options']>(() =>
    presentation.value.options.map((option, index) => {
      const { color } = candidates.value[index]
      if (color !== undefined) assertThemeColor(uiBackend, color)
      return { ...option, color: color ?? 'primary' }
    }),
  )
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
    :options="segments"
    @choose="choose"
    @blur="blur"
  />
</template>
