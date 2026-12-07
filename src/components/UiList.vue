<script
  setup
  lang="ts"
  generic="T, F = Record<string, unknown>, S extends string = string"
>
  import type {
    UiCollectionMessages,
    UiCollectionInfinitySlotProps,
    UiCollectionEmptySlotProps,
    UiCollectionInfinityErrorSlotProps,
  } from '../collection/feedback'
  import { useZComponent } from '../stacking/runtime'
  import type { UiZOrderProps } from '../stacking/authoring'

  import { computed, defineComponent, type PropType, type VNode } from 'vue'
  import UiEmpty from './UiEmpty.vue'
  import View from '@uninterface/backend/UiList.vue'
  import { uiBackend } from '@uninterface/backend'
  import { assertUiCapabilities } from '../backend/capabilities'
  import type {
    UiListBinding,
    UiListItemContext,
    UiListLoadErrorContext,
  } from '../bindings/list'
  import { provideUiListItemState } from '../collection/listItemState'
  import type { UiListSlotProps } from '../bindings/table-column'
  import { useCollection } from './internal/collection'
  import { useUiStrategyNode, provideStrategyView } from '../strategy/context'
  import { useLoadError } from './internal/load-error'
  defineOptions({ inheritAttrs: false })
  const props = defineProps<
    UiZOrderProps & {
      binding: UiListBinding<T, F, S>
      ariaLabel?: string
      columns?: number
      columnWidth?: string
      height?: 'content' | 'full'
      scroll?: 'none' | 'horizontal' | 'vertical' | 'both'
      loading?: boolean
      infinite?: boolean
      messages?: UiCollectionMessages
      showSummary?: boolean
    }
  >()
  const emit = defineEmits<{
    'load-error': [error: Error, context: UiListLoadErrorContext<F, S>]
  }>()
  useLoadError<UiListLoadErrorContext<F, S>>(
    () => props.binding,
    (error, context) => emit('load-error', error, context),
  )
  defineSlots<{
    default?(props: UiListSlotProps<T>): VNode[]
    empty?(props: UiCollectionEmptySlotProps): VNode[]
    'infinity-loading'?(props: UiCollectionInfinitySlotProps): VNode[]
    'infinity-complete'?(props: UiCollectionInfinitySlotProps): VNode[]
    'infinity-error'?(props: UiCollectionInfinityErrorSlotProps): VNode[]
  }>()
  provideStrategyView(useUiStrategyNode('list'))
  provideUiListItemState()
  const ItemScope = defineComponent({
    props: {
      context: {
        type: Object as PropType<UiListItemContext<T>>,
        required: true,
      },
    },
    setup(itemProps, { slots }) {
      // A row keeps its key and descendants when the binding replaces its context.
      const context = Object.freeze<UiListItemContext<T>>({
        get key() {
          return itemProps.context.key
        },
        get item() {
          return itemProps.context.item
        },
        get current() {
          return itemProps.context.current
        },
        get selected() {
          return itemProps.context.selected
        },
        get selectable() {
          return itemProps.context.selectable
        },
        get disabled() {
          return itemProps.context.disabled
        },
        get pending() {
          return itemProps.context.pending
        },
        get error() {
          return itemProps.context.error
        },
        get bindings() {
          return itemProps.context.bindings
        },
        requestSelected(selected) {
          itemProps.context.requestSelected(selected)
        },
      })
      provideUiListItemState(context)
      return () => slots.default?.({ context })
    },
  })
  assertUiCapabilities(uiBackend, [
    'list.view.v2',
    'empty.v1',
    'loading.region.v1',
  ])
  const collection = useCollection(props)
  const view = computed(() => {
    if (props.columns !== undefined && props.columnWidth !== undefined)
      throw new Error('UiList columns and columnWidth are mutually exclusive.')
    if (
      props.columns !== undefined &&
      (!Number.isSafeInteger(props.columns) || props.columns <= 0)
    )
      throw new Error('UiList columns must be a positive integer.')
    if (
      props.columnWidth !== undefined &&
      (!/^(?:\d+(?:\.\d+)?|\.\d+)(?:rem|em|px)$/.test(props.columnWidth) ||
        parseFloat(props.columnWidth) <= 0)
    )
      throw new Error(
        'UiList columnWidth must be a positive rem, em or px length.',
      )
    return {
      ...collection.value,
      columns: props.columns,
      columnWidth: props.columnWidth,
    }
  })
  useZComponent()
  const messagesReady = collection.messagesReady
</script>
<template>
  <View
    v-if="messagesReady"
    v-bind="{ ...$attrs, ...view }"
  >
    <template #default="{ row }">
      <ItemScope
        :key="row.key"
        :context="row.context as UiListItemContext<T>"
        #default="{ context }"
      >
        <slot
          :item="row.item as T"
          :context="context"
        />
      </ItemScope>
    </template>
    <template
      v-if="$slots['infinity-loading']"
      #infinity-loading="values"
    >
      <slot
        name="infinity-loading"
        v-bind="values"
      />
    </template>
    <template
      v-if="$slots['infinity-complete']"
      #infinity-complete="values"
    >
      <slot
        name="infinity-complete"
        v-bind="values"
      />
    </template>
    <template #empty="{ cause }">
      <slot
        name="empty"
        :cause="cause"
      >
        <UiEmpty :cause="cause" />
      </slot>
    </template>
    <template #infinity-error="values">
      <slot
        name="infinity-error"
        v-bind="values"
      >
        <span>{{ view.message }}</span>
      </slot>
    </template>
  </View>
</template>
