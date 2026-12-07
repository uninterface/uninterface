<script setup lang="ts">
  import { computed, inject, provide, ref, toRaw } from 'vue'
  import { uiBackend } from '@uninterface/backend'
  import UiButton from './UiButton.vue'
  import UiInputFrame from './UiInputFrame.vue'
  import UiTextInput from './UiTextInput.vue'
  import { assertUiCapabilities } from '../backend/capabilities'
  import { controlBinding, fieldKey } from '../controls/context'
  import { fieldValidation } from '../controls/field'
  import { numberInputPolicy } from '../controls/number-codec'
  import { useMessages } from '../i18n/messages'
  import type { UiZOrderProps } from '../stacking/authoring'
  import { focusControl } from './internal/focus'
  import { withoutTargetAttributes } from './internal/view-listeners'
  import { textEditorRoleKey } from './internal/editorAttributes'

  defineOptions({ inheritAttrs: false })
  const props = withDefaults(
    defineProps<
      UiZOrderProps & {
        step?: number
        variant?: 'stack' | 'split'
        disabled?: boolean
        readonly?: boolean
      }
    >(),
    { step: 1, variant: 'stack' },
  )
  assertUiCapabilities(uiBackend, ['input.number.v1'])
  const variant = computed(() => {
    if (props.variant !== 'stack' && props.variant !== 'split')
      throw new Error('UiNumberInput: unsupported variant.')
    return props.variant
  })
  // The input frame already registers the field's focus handle with its owner.
  const context = inject(fieldKey)
  if (!context) throw new Error('UiNumberInput must be placed in UiField.')
  const frame = ref<InstanceType<typeof UiInputFrame>>()
  const field = computed(() => context.value.field)
  const policy = computed(() =>
    numberInputPolicy(toRaw(fieldValidation(field.value).codec), props.step),
  )
  const draft = computed(() => policy.value.draft(field.value.state.input))
  const disabled = computed(
    () => controlBinding(context.value, props.disabled).disabled,
  )
  defineExpose({ focus: () => focusControl(frame, () => disabled.value) })
  const messages = useMessages('numbers')
  const messagesReady = messages.ready
  provide(textEditorRoleKey, 'spinbutton')

  function step(direction: 'decrease' | 'increase', focus = false) {
    if (disabled.value || props.readonly) return
    const next = draft.value[direction]
    if (next === undefined) return
    const update = field.value.set(next)
    if (focus) void frame.value?.focus()
    return update
  }

  function keydown(event: KeyboardEvent) {
    if (
      event.defaultPrevented ||
      event.isComposing ||
      event.altKey ||
      event.ctrlKey ||
      event.metaKey ||
      event.shiftKey ||
      disabled.value ||
      props.readonly
    )
      return
    if (event.key !== 'ArrowUp' && event.key !== 'ArrowDown') return
    event.preventDefault()
    event.stopPropagation()
    return step(event.key === 'ArrowUp' ? 'increase' : 'decrease')
  }
</script>

<template>
  <UiInputFrame
    ref="frame"
    :data-ui-number-input="variant"
    :disabled="disabled"
    :readonly="readonly"
    :z-order="zOrder"
  >
    <UiTextInput
      v-bind="
        withoutTargetAttributes($attrs, [
          'role',
          'aria-readonly',
          'aria-valuemin',
          'aria-valuemax',
          'aria-valuenow',
          'aria-valuetext',
        ])
      "
      inputmode="decimal"
      :aria-readonly="readonly || undefined"
      :aria-valuemin="policy.min"
      :aria-valuemax="policy.max"
      :aria-valuenow="draft.now"
      :aria-valuetext="draft.text"
      @keydown="keydown"
    />
    <UiButton
      v-if="messagesReady"
      data-ui-number-step="decrease"
      variant="text"
      tabindex="-1"
      :aria-label="messages.decreaseNumber"
      :disabled="draft.decrease === undefined"
      @click="step('decrease', true)"
    >
      −
    </UiButton>
    <UiButton
      v-if="messagesReady"
      data-ui-number-step="increase"
      variant="text"
      tabindex="-1"
      :aria-label="messages.increaseNumber"
      :disabled="draft.increase === undefined"
      @click="step('increase', true)"
    >
      +
    </UiButton>
  </UiInputFrame>
</template>
