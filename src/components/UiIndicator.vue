<script setup lang="ts">
  import { computed, useId } from 'vue'
  import View from '@uninterface/backend/UiIndicator.vue'
  import { uiBackend } from '@uninterface/backend'
  import { assertUiCapabilities, type UiIndicatorViewProps } from '../backend'
  import type { UiIndicatorBinding } from '../bindings/indicator'
  import { useUiI18n } from '../i18n/context'
  import { assertThemeColor, type UiThemeColor } from '../presentation/theme'
  import type { UiZOrderProps } from '../stacking/authoring'
  import { useZComponent } from '../stacking/runtime'

  const props = withDefaults(
    defineProps<
      UiZOrderProps & {
        binding?: UiIndicatorBinding
        count?: number
        max?: number
        visible?: boolean
        placement?: UiIndicatorViewProps['placement']
        color?: UiThemeColor
        label?: string
      }
    >(),
    { visible: true },
  )
  defineSlots<{ host?: (scope: { descriptionId?: string }) => unknown }>()
  const id = `${useId()}-indicator`
  const i18n = useUiI18n()
  useZComponent()
  assertUiCapabilities(uiBackend, ['indicator.v1'])

  const presentation = computed<UiIndicatorViewProps>(() => {
    const { binding, max, placement = 'top-end' } = props
    if (binding !== undefined) {
      if (
        binding?.target !== 'indicator' ||
        typeof binding.visible !== 'boolean'
      )
        throw new Error('UiIndicator: incompatible indicator binding.')
      if (props.count !== undefined || props.label !== undefined)
        throw new Error('UiIndicator: count and label belong to the binding.')
    }

    const count = binding ? binding.count : props.count
    const label = binding ? binding.label : props.label
    const color = props.color ?? binding?.color
    if (count !== undefined && (!Number.isSafeInteger(count) || count < 0))
      throw new Error('UiIndicator: count must be a nonnegative safe integer.')
    if (max !== undefined && (!Number.isSafeInteger(max) || max < 1))
      throw new Error('UiIndicator: max must be a positive safe integer.')
    if (
      !['top-start', 'top-end', 'bottom-start', 'bottom-end'].includes(
        placement,
      )
    )
      throw new Error('UiIndicator: invalid placement.')
    if (label !== undefined && typeof label !== 'string')
      throw new Error('UiIndicator: label must be text.')
    if (color !== undefined) assertThemeColor(uiBackend, color)

    // When hidden, keep rendering the same host and drop its description.
    if (binding?.visible === false || props.visible === false || count === 0)
      return { placement }

    const fullCount = count === undefined ? undefined : i18n.number(count)
    const description = label?.trim() || fullCount
    const text =
      max !== undefined && count !== undefined && count > max
        ? `${i18n.number(max)}+`
        : fullCount
    return {
      placement,
      marker: text === undefined ? { kind: 'dot' } : { kind: 'count', text },
      color,
      label: description,
      descriptionId: description ? id : undefined,
    }
  })
</script>

<template>
  <View
    v-bind="presentation"
    :placement="$slots.host ? presentation.placement : undefined"
    :description-id="$slots.host ? presentation.descriptionId : undefined"
  >
    <template
      v-if="$slots.host"
      #host
    >
      <slot
        name="host"
        :description-id="presentation.descriptionId"
      />
    </template>
  </View>
</template>
