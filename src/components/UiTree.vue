<script setup lang="ts" generic="T, S extends 'single' | 'multiple' = 'single'">
  import {
    computed,
    inject,
    nextTick,
    onMounted,
    ref,
    useId,
    watch,
    watchEffect,
  } from 'vue'
  import View from '@uninterface/backend/UiTree.vue'
  import { uiBackend } from '@uninterface/backend'
  import { assertUiCapabilities } from '../backend/capabilities'
  import { controlBinding, fieldKey } from '../controls/context'
  import { sameUiSelectionKeys } from '../controls/multiple-selection'
  import { useMessages } from '../i18n/messages'
  import { requireUiText } from '../text/source'
  import { useZComponent } from '../stacking/runtime'
  import { provideStrategyView, useUiStrategyNode } from '../strategy/context'
  import type { UiTreeCollection, UiTreeControl } from '../tree/control'
  import type { UiBranchLoadErrorContext } from '../loading/load-error'
  import { useLoadError } from './internal/load-error'
  import { resolveTreeChecks } from '../tree/selection'
  import type {
    UiTreeSlotProps,
    UiTreeViewBinding,
    UiTreeViewNode,
    UiTreeViewStatus,
  } from '../tree/view'
  import type { UiFocusHandle } from '../backend'
  import { focusControl } from './internal/focus'
  import UiEmpty from './UiEmpty.vue'
  import UiLoadingIndicator from './UiLoadingIndicator.vue'

  defineOptions({ inheritAttrs: false })
  type SelectionValue = S extends 'single' ? string | null : string[]
  const props = defineProps<{
    control: UiTreeControl<T>
    selection?: S
    expandedKeys?: readonly string[]
    label?: string
    disabled?: boolean
    readonly?: boolean
    ariaDescribedby?: string
  }>()
  const emit = defineEmits<{
    'update:expandedKeys': [value: readonly string[]]
    'load-error': [error: Error, context: UiBranchLoadErrorContext]
  }>()
  useLoadError<UiBranchLoadErrorContext>(
    () => props.control,
    (error, context) => emit('load-error', error, context),
  )
  const model = defineModel<SelectionValue>()
  defineSlots<{
    default?(scope: UiTreeSlotProps<T>): any
    icon?(scope: UiTreeSlotProps<T>): any
    end?(scope: UiTreeSlotProps<T>): any
    empty?(): any
  }>()

  useZComponent()
  provideStrategyView(useUiStrategyNode('selection-editor'))
  assertUiCapabilities(uiBackend, [
    'tree.inline.v1',
    'loading.indicator.v1',
    'empty.v1',
    'control.focus.v1',
  ])
  const field = inject(fieldKey)
  const fallbackId = useId()
  const view = ref<UiFocusHandle>()
  const entries = useMessages('entries')
  const entriesReady = entries.ready
  const mode = computed(() => {
    const value = props.selection ?? 'single'
    if (value !== 'single' && value !== 'multiple')
      throw new Error('UiTree selection must be single or multiple.')
    return value
  })
  const localExpanded = ref<readonly string[]>([])
  const expanded = computed(() => props.expandedKeys ?? localExpanded.value)
  const fieldBinding = computed(
    () =>
      field && {
        ...controlBinding(field.value, props.disabled),
        id: field.value.id || fallbackId,
      },
  )
  const describedBy = computed(() => {
    const ids = [props.ariaDescribedby, fieldBinding.value?.describedBy]
      .join(' ')
      .match(/\S+/g)
    return [...new Set(ids)].join(' ') || undefined
  })
  const disabled = computed(() =>
    Boolean(
      props.disabled || props.control.disposed || fieldBinding.value?.disabled,
    ),
  )
  // Field validation publishes state even when it keeps the same draft.
  const selectionInput = computed(() =>
    field ? field.value.field.state.input : model.value,
  )
  const selection = computed<readonly string[]>(() => {
    if (field && model.value !== undefined)
      throw new Error('UiTree selection belongs to its UiField.')
    const input: unknown = selectionInput.value
    if (mode.value === 'single') {
      if (input == null) return []
      if (typeof input === 'string') return [input]
      throw new Error('Single tree selection requires a string key or null.')
    }
    if (input === undefined && !field) return []
    if (!Array.isArray(input) || input.some((key) => typeof key !== 'string'))
      throw new Error(
        'Multiple tree selection requires an array of string keys.',
      )
    return [...new Set(input)]
  })
  const pendingChecks = ref<{
    branches: readonly string[]
    leaves: readonly string[]
  }>({ branches: [], leaves: [] })
  let writtenKeys: readonly string[] | undefined
  function sameOrderedKeys(left: readonly string[], right: readonly string[]) {
    return (
      left.length === right.length && left.every((key, i) => key === right[i])
    )
  }
  function clearPendingChecks() {
    pendingChecks.value = { branches: [], leaves: [] }
    writtenKeys = undefined
  }
  watch(
    [mode, () => props.control, () => field?.value.field],
    clearPendingChecks,
  )
  // Vue can apply modelValue and selection in either order in one prop update.
  watch(selection, (keys) => {
    if (!writtenKeys || !sameOrderedKeys(keys, writtenKeys))
      clearPendingChecks()
    writtenKeys = undefined
  })
  const checks = computed(() =>
    mode.value === 'multiple'
      ? resolveTreeChecks(
          props.control,
          [...selection.value, ...pendingChecks.value.leaves],
          pendingChecks.value.branches,
        )
      : undefined,
  )
  watch(checks, (next) => {
    if (!next || !pendingChecks.value.branches.length) return
    if (
      sameOrderedKeys(next.pending, pendingChecks.value.branches) &&
      !next.addedByPendingCheck.length
    )
      return
    // Record the accepted children before a later asynchronous refresh can replace them.
    pendingChecks.value = {
      branches: next.pending,
      leaves: [...pendingChecks.value.leaves, ...next.addedByPendingCheck],
    }
  })
  const projection = computed(() => {
    const visible: UiTreeViewNode<T>[] = []
    const statuses: UiTreeViewStatus[] = []
    const known = new Map<string, UiTreeViewNode<T>>()
    const chosen = new Set(selection.value)
    const open = new Set(expanded.value)

    function reportLoading(collection: UiTreeCollection<T>, key?: string) {
      const busy =
        collection.status === 'loading' || collection.status === 'refreshing'
      if (busy) statuses.push({ key, busy: true })
      return busy
    }

    function walk(
      collection: UiTreeCollection<T>,
      depth: number,
      shown: boolean,
      parent?: string,
    ): UiTreeViewNode<T>[] {
      return collection.nodes.map((node, index) => {
        const label = requireUiText(
          node.label,
          `Tree node ${node.key} requires a label.`,
        )
        const childrenSource =
          node.children === undefined
            ? undefined
            : props.control.collection(node.key)
        const hasChildren = Boolean(childrenSource?.nodes.length)
        const leaf =
          !childrenSource ||
          (childrenSource.loaded &&
            !hasChildren &&
            childrenSource.status === 'ready')
        const expandable = !leaf
        const checkState = checks.value?.state(node.key)
        const context = {
          key: node.key,
          label,
          depth,
          expandable,
          expanded: expandable && open.has(node.key),
          selected: checkState
            ? checkState === 'checked'
            : chosen.has(node.key),
          indeterminate: checkState === 'mixed',
          selectable:
            checks.value?.canToggle(node.key) ??
            ((node.selectable ?? leaf) && !node.disabled),
          disabled: Boolean(node.disabled || disabled.value),
        }
        const children: UiTreeViewNode<T>[] = []
        const projected = {
          item: node.item,
          context,
          children,
          parent,
          position: index + 1,
          siblings: collection.nodes.length,
          loading: false,
        }
        known.set(node.key, projected)
        if (shown) visible.push(projected)
        if (childrenSource) {
          projected.loading =
            shown &&
            open.has(node.key) &&
            reportLoading(childrenSource, node.key)
          children.push(
            ...walk(
              childrenSource,
              depth + 1,
              shown && context.expanded,
              node.key,
            ),
          )
        }
        return projected
      })
    }

    const root = props.control.collection()
    const empty = root.status === 'ready' && !root.nodes.length
    if (!empty) reportLoading(root)
    const nodes = walk(root, 1, true)
    return { nodes, visible, statuses, known, empty }
  })
  function editable(key: string) {
    const node = projection.value.known.get(key)
    if (!node) return true
    return (
      node.context.selectable &&
      props.control.collection(node.parent).status === 'ready'
    )
  }
  function write(keys: readonly string[]) {
    const value = mode.value === 'single' ? (keys[0] ?? null) : [...keys]
    if (field) {
      const control = field.value.field
      void control.set(value).then(() => control.validate())
    } else model.value = value as SelectionValue
  }
  function applyChecks({
    keys,
    pending,
  }: {
    keys: string[]
    pending: string[]
  }) {
    if (
      !sameOrderedKeys(pending, pendingChecks.value.branches) ||
      pendingChecks.value.leaves.length
    )
      pendingChecks.value = { branches: pending, leaves: [] }
    if (sameUiSelectionKeys(keys, selection.value)) return
    writtenKeys = keys
    write(keys)
    void nextTick(() => {
      if (writtenKeys === keys) writtenKeys = undefined
    })
  }
  watch(
    [checks, disabled, () => props.readonly],
    ([next, locked, readonly]) => {
      if (!next || !pendingChecks.value.leaves.length || locked || readonly)
        return
      applyChecks({
        keys: next.keys,
        pending: next.pending,
      })
    },
    { flush: 'post' },
  )
  function choose(key: string) {
    if (disabled.value || props.readonly) return
    const node = projection.value.known.get(key)
    if (!node || !editable(key)) return
    const keys = selection.value
    if (mode.value === 'single') {
      if (keys.every(editable)) write(keys[0] === key ? [] : [key])
    } else if (checks.value) applyChecks(checks.value.toggle(key))
  }
  function activate(key: string) {
    const context = projection.value.known.get(key)?.context
    if (!context || context.disabled) return
    if (
      mode.value === 'single' &&
      context.expandable &&
      !props.control.collection(key).loaded
    )
      toggle(key, !context.expanded)
    else if (context.selectable) choose(key)
    else if (context.expandable) toggle(key, !context.expanded)
  }
  function toggle(key: string, open: boolean) {
    const node = projection.value.known.get(key)
    if (
      !node?.context.expandable ||
      node.context.disabled ||
      node.context.expanded === open
    )
      return
    const keys = open
      ? [...expanded.value, key]
      : expanded.value.filter((value) => value !== key)
    if (props.expandedKeys === undefined) localExpanded.value = keys
    emit('update:expandedKeys', keys)
  }
  const mounted = ref(false)
  onMounted(() => {
    mounted.value = true
  })
  watchEffect(() => {
    if (!mounted.value || disabled.value) return
    void props.control.load()
    for (const node of projection.value.visible)
      if (node.context.expanded && !node.context.disabled)
        void props.control.load(node.context.key)
  })
  watch(expanded, (keys, previous) => {
    if (!mounted.value || disabled.value) return
    const control = props.control
    for (const key of keys) {
      if (previous.includes(key)) continue
      const node = projection.value.known.get(key)
      if (
        node?.context.expandable &&
        !node.context.disabled &&
        control.collection(key).status === 'error'
      )
        void control.refresh(key)
    }
  })
  const binding = computed<UiTreeViewBinding<T>>(() => ({
    ...projection.value,
    expandedKeys: expanded.value,
    selection: mode.value,
    label: field?.value.label || props.label,
    describedBy: describedBy.value,
    field: fieldBinding.value,
    disabled: disabled.value,
    readonly: props.readonly,
    toggle,
    activate,
    choose,
    leave() {
      if (field && !disabled.value) void field.value.field.validate()
    },
  }))
  defineExpose({ focus: () => focusControl(view, () => disabled.value) })
</script>

<template>
  <View
    v-if="entriesReady"
    ref="view"
    v-bind="$attrs"
    :binding="binding"
  >
    <template
      v-if="$slots.default"
      #default="scope"
    >
      <slot v-bind="scope" />
    </template>
    <template
      v-if="$slots.icon"
      #icon="scope"
    >
      <slot
        name="icon"
        v-bind="scope"
      />
    </template>
    <template
      v-if="$slots.end"
      #end="scope"
    >
      <slot
        name="end"
        v-bind="scope"
      />
    </template>
    <template #loading="{ id }">
      <UiLoadingIndicator
        :id="id"
        role="status"
        data-ui-tree-loading
      />
    </template>
    <template #feedback="{ id }">
      <UiLoadingIndicator
        :id="id"
        role="status"
        data-ui-tree-loading
      >
        {{ entries.entriesLoading }}
      </UiLoadingIndicator>
    </template>
    <template #empty>
      <slot name="empty"><UiEmpty /></slot>
    </template>
  </View>
</template>
