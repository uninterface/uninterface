<script setup lang="ts">
  import { useZComponent } from '../stacking/runtime'
  import type { UiZOrderProps } from '../stacking/authoring'
  useZComponent()

  import { useUiStrategyNode, provideStrategyView } from '../strategy/context'
  import UiIcon from './UiIcon.vue'
  import { useNavigationBoundary } from '../navigation/boundary'
  import { useUiMenuPopup } from '../backend/menuView'
  import type { UiEntryViewNode, UiNavMenuViewBinding } from '../backend'
  import {
    computed,
    getCurrentInstance,
    onDeactivated,
    useSlots,
    watch,
  } from 'vue'
  import View from '@uninterface/backend/UiNavMenu.vue'
  import { uiBackend } from '@uninterface/backend'
  import { assertUiCapabilities } from '../backend/capabilities'
  import type { UiEntryControl } from '../entries/control'
  import type {
    UiNavMenuBinding,
    UiNavMenuPresentation,
  } from '../navigation/menu'
  import { useEntryView } from '../entries/view'
  import type { UiBranchLoadErrorContext } from '../loading/load-error'
  import { useLoadError } from './internal/load-error'
  import { withoutViewListeners } from './internal/view-listeners'
  defineOptions({ inheritAttrs: false })
  const surfaces = useUiMenuPopup()
  defineExpose({ ownsTarget: surfaces.contains })
  provideStrategyView(useUiStrategyNode('navigation-menu'))
  const props = withDefaults(
    defineProps<
      UiZOrderProps & {
        binding?: UiNavMenuBinding
        control?: UiEntryControl
        modelValue?: string
        ariaLabel?: string
        presentation?: UiNavMenuPresentation
        width?: 'full' | 'content'
        expandedKeys?: readonly string[]
      }
    >(),
    { presentation: 'horizontal' },
  )
  const emit = defineEmits<{
    activate: [key: string]
    'update:expandedKeys': [keys: readonly string[]]
    'load-error': [error: Error, context: UiBranchLoadErrorContext]
  }>()
  assertUiCapabilities(uiBackend, ['navigation.menu.v2'])
  const slots = useSlots()
  defineSlots<{
    entry?(scope: {
      entry: Exclude<UiEntryViewNode['entry'], { kind: 'separator' }>
    }): unknown
    icon?(scope: {
      entry: Exclude<UiEntryViewNode['entry'], { kind: 'separator' }>
      icon?: unknown
    }): unknown
    end?: NonNullable<UiNavMenuViewBinding['renderEnd']>
  }>()
  const instance = getCurrentInstance()!
  const control = computed(() => {
    if (
      Boolean(props.binding) === Boolean(props.control) ||
      (props.binding &&
        (props.modelValue !== undefined || instance.vnode.props?.onActivate))
    )
      throw new Error(
        'UiNavMenu requires either binding or control; bound current state cannot be overridden.',
      )
    return props.binding?.control ?? props.control!
  })
  const current = () => props.binding?.currentKey ?? props.modelValue
  useLoadError<UiBranchLoadErrorContext>(
    () => props.binding ?? control.value,
    (error, context) => emit('load-error', error, context),
  )
  const persistent = () => props.presentation === 'vertical-tree'
  const view = useEntryView(() => control.value, slots, true, current, {
    persistent,
    expandedKeys: () => (persistent() ? props.expandedKeys : undefined),
    updateExpanded: (keys) => {
      if (persistent()) emit('update:expandedKeys', keys)
    },
    currentPath: () => props.binding?.currentPath,
    href: (key) => props.binding?.href(key),
    disabled: () => control.value.disposed || Boolean(props.binding?.disabled),
    request: (key, event) => {
      void activate(key, event)
    },
  })
  watch(
    () => props.presentation,
    () => {
      if (!persistent()) view.collapse()
    },
  )
  onDeactivated(() => {
    view.collapse()
  })
  const boundary = useNavigationBoundary(
    () => props.presentation === 'horizontal',
  )
  // Project fallback artwork only onto rail roots; never mutate the source.
  function railEntries(
    nodes: readonly UiEntryViewNode[],
  ): readonly UiEntryViewNode[] {
    return nodes.map((node) =>
      node.entry.kind === 'group'
        ? { ...node, children: railEntries(node.children ?? []) }
        : node.entry.kind !== 'separator' && !node.entry.icon
          ? {
              ...node,
              entry: { ...node.entry, icon: { name: 'menu-item' } },
            }
          : node,
    )
  }
  const binding = computed(() => {
    if (!props.ariaLabel?.trim())
      throw new Error('UiNavMenu requires aria-label.')
    if (
      !['horizontal', 'vertical-tree', 'vertical-popup', 'icon-popup'].includes(
        props.presentation,
      )
    )
      throw new Error('Unsupported navigation presentation.')
    if (props.width !== undefined) {
      if (props.width !== 'full' && props.width !== 'content')
        throw new Error('UiNavMenu: width must be full or content.')
      assertUiCapabilities(uiBackend, ['navigation.menu.width.v1'])
    }
    return {
      entries:
        props.presentation === 'icon-popup'
          ? railEntries(view.entries.value)
          : view.entries.value,
      status: view.status.value,
      label: props.ariaLabel,
      presentation: props.presentation,
      width: props.width,
      boundary: boundary.value,
    }
  })
  function viewBinding(): UiNavMenuViewBinding {
    if (!persistent() || !slots.end) return binding.value
    assertUiCapabilities(uiBackend, ['navigation.menu.end.v1'])
    return { ...binding.value, renderEnd: slots.end }
  }
  async function activate(key: string, event?: MouseEvent) {
    const entry = control.value.find(key)
    if (
      !entry ||
      (entry.kind && entry.kind !== 'item') ||
      entry.disabled ||
      control.value.disposed ||
      props.binding?.disabled
    ) {
      event?.preventDefault()
      return
    }
    if (
      event &&
      (event.button !== 0 ||
        event.ctrlKey ||
        event.metaKey ||
        event.shiftKey ||
        event.altKey)
    )
      return
    if (!persistent()) view.collapse()
    if (props.binding) await props.binding.request(key, event)
    else emit('activate', key)
  }
</script>
<template>
  <View
    v-if="view.messagesReady.value"
    v-bind="withoutViewListeners($attrs, ['expand', 'retry'])"
    :binding="viewBinding()"
    @activate="activate"
    @expand="view.expand"
  >
    <template #entry="scope">
      <component
        :is="view.EntryContent"
        :entry="scope.entry"
      />
    </template>
    <template #icon="scope">
      <slot
        name="icon"
        v-bind="scope"
      >
        <UiIcon
          v-if="scope.entry.icon"
          :name="scope.entry.icon.name"
          :tone="scope.entry.icon.tone"
        />
      </slot>
    </template>
  </View>
</template>
