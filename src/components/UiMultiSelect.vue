<script setup lang="ts" generic="P = unknown">
  import { requireUiText, resolveUiText } from '../text/source'
  import { useZComponent } from '../stacking/runtime'
  import type { UiZOrderProps } from '../stacking/authoring'
  import { computed, ref, watch, onScopeDispose, onDeactivated } from 'vue'
  import View from '@uninterface/backend/UiMultiSelect.vue'
  import { uiBackend } from '@uninterface/backend'
  import { assertUiCapabilities } from '../backend/capabilities'
  import { useUiStrategyNode, provideStrategyView } from '../strategy/context'
  import { controlBinding, useField } from '../controls/context'
  import {
    multiSelectKeys,
    reconcileMultiSelection,
  } from '../controls/multiple-selection'
  import { focusControl } from './internal/focus'
  import {
    describedEditorBinding,
    pickerAttributes,
  } from './internal/editorAttributes'
  import { useMessages } from '../i18n/messages'
  import type { UiBranchLoadErrorContext } from '../loading/load-error'
  import { useLoadError } from './internal/load-error'
  import type { UiEntryControl } from '../entries/control'
  import type { UiEntry } from '../entries/types'
  import type {
    UiFocusHandle,
    UiMultiSelectViewProps,
    UiSelectOption,
  } from '../backend'

  useZComponent()
  defineOptions({ inheritAttrs: false })
  const props = withDefaults(
    defineProps<
      UiZOrderProps & {
        control: UiEntryControl<P>
        placeholder?: string
        disabled?: boolean
        autoLoad?: boolean
      }
    >(),
    { autoLoad: true },
  )
  assertUiCapabilities(uiBackend, [
    'input.select.multiple.v1',
    'control.focus.v1',
  ])
  type ValueDisplay = {
    key: string
    label: string
    payload: P | undefined
  }
  const slots = defineSlots<{
    option?(props: ValueDisplay & { selected: boolean; disabled: boolean }): any
    value?(props: ValueDisplay): any
  }>()
  const emit = defineEmits<{
    'selection-change': [
      keys: readonly string[],
      previousKeys: readonly string[],
    ]
    'load-error': [error: Error, context: UiBranchLoadErrorContext]
  }>()
  useLoadError<UiBranchLoadErrorContext>(
    () => props.control,
    (error, context) => emit('load-error', error, context),
  )
  function checkPresentation() {
    if (slots.option || slots.value)
      assertUiCapabilities(uiBackend, ['input.select.multiple.v2'])
    return true
  }
  function payloadFor(key: string) {
    const entry = props.control.describe(key)
    return entry && (entry.kind === undefined || entry.kind === 'item')
      ? entry.payload
      : undefined
  }
  provideStrategyView(useUiStrategyNode('selection-editor'))
  const field = useField()
  let attachment = 0
  onScopeDispose(() => attachment++)
  onDeactivated(() => attachment++)
  const messages = useMessages('entries')
  const view = ref<UiFocusHandle>()
  const binding = computed(() =>
    controlBinding(field.value, props.disabled || props.control.disposed),
  )
  const value = computed(() => multiSelectKeys(field.value.field.state.input))
  const collection = computed(() => props.control.collection())
  const candidates = computed(() => {
    const result: UiSelectOption[] = []
    function visit(entries: readonly UiEntry<P>[], group?: string) {
      for (const entry of entries) {
        if (entry.kind === 'separator') continue
        if (entry.kind === 'submenu')
          throw new Error(
            'UiMultiSelect does not support hierarchical selection.',
          )
        if (entry.kind === 'group') {
          if (group !== undefined)
            throw new Error('UiMultiSelect supports one group level.')
          visit(
            entry.entries,
            requireUiText(
              entry.label,
              `Entry ${entry.key} requires a text label.`,
            ),
          )
        } else {
          if (props.control.selectionFor(entry.key))
            throw new Error(
              'UiMultiSelect selection belongs to its field, not an entry selection scope.',
            )
          result.push({
            value: entry.key,
            label: requireUiText(
              entry.label,
              `Entry ${entry.key} requires a text label.`,
            ),
            disabled: entry.disabled,
            group,
          })
        }
      }
    }
    visit(collection.value.entries)
    return result
  })
  watch(
    () => [props.control, props.autoLoad] as const,
    ([control, autoLoad]) => {
      if (
        autoLoad &&
        !control.disposed &&
        control.collection().status === 'idle'
      )
        return control.load()
    },
    { immediate: true },
  )
  const presentation = computed<UiMultiSelectViewProps>(() => {
    const state = collection.value.status
    const ready = state === 'ready'
    const pending = state === 'loading' || state === 'refreshing'
    const options = ready ? [...candidates.value] : []
    for (const key of value.value) {
      if (options.some((option) => option.value === key)) continue
      const label = resolveUiText(props.control.describe(key)?.label) ?? key
      options.push({
        value: key,
        label: ready
          ? `${label} — ${messages.value.selectionUnavailable}`
          : label,
        disabled: !ready,
      })
    }
    return {
      binding: binding.value,
      value: value.value,
      options,
      placeholder: props.placeholder,
      available: ready,
      clearLabel: messages.value.clearSelection,
      clearable:
        ready &&
        !binding.value.disabled &&
        value.value.some(
          (key) =>
            !candidates.value.find((option) => option.value === key)?.disabled,
        ),
      status: {
        state,
        pending,
        message:
          state === 'idle'
            ? messages.value.entriesNotLoaded
            : pending
              ? messages.value.entriesLoading
              : state === 'error'
                ? messages.value.entriesFailed
                : !candidates.value.length
                  ? collection.value.query
                    ? messages.value.emptyNoMatch
                    : messages.value.entriesEmpty
                  : '',
      },
    }
  })
  async function update(requested: string[]) {
    if (binding.value.disabled || collection.value.status !== 'ready') return
    const current = value.value
    const next = reconcileMultiSelection(current, requested, candidates.value)
    if (
      next.length === current.length &&
      next.every((key, index) => key === current[index])
    )
      return
    const control = field.value.field
    const source = props.control
    const version = attachment
    const revision = control.state.revision + 1
    const write = control.set(next)
    if (control.state.revision === revision)
      emit('selection-change', [...next], [...current])
    await write
    if (
      version === attachment &&
      field.value.field === control &&
      props.control === source &&
      control.state.revision === revision &&
      !binding.value.disabled
    )
      await control.validate()
  }
  function requestLoad() {
    if (binding.value.disabled) return
    if (collection.value.status === 'error') return props.control.refresh()
    if (collection.value.status === 'idle') return props.control.load()
  }
  function blur() {
    if (!binding.value.disabled) return field.value.field.validate()
  }
  defineExpose({
    focus: () => focusControl(view, () => binding.value.disabled),
  })
  const messagesReady = messages.ready
</script>
<template>
  <View
    v-if="messagesReady && checkPresentation()"
    ref="view"
    v-bind="{ ...pickerAttributes($attrs), ...presentation }"
    :binding="describedEditorBinding(binding, $attrs)"
    @update="update"
    @clear="update([])"
    @request-load="requestLoad"
    @blur="blur"
  >
    <template
      v-if="slots.option"
      #option="{ value: key, label, disabled }"
    >
      <slot
        name="option"
        :key="key"
        :label="label"
        :payload="payloadFor(key)"
        :disabled="!presentation.available || Boolean(disabled)"
        :selected="value.includes(key)"
      >
        {{ label }}
      </slot>
    </template>
    <template
      v-if="slots.value"
      #value="{ value: key, label }"
    >
      <slot
        name="value"
        :key="key"
        :label="label"
        :payload="payloadFor(key)"
      >
        {{ label }}
      </slot>
    </template>
  </View>
</template>
