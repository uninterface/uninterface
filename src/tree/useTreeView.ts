import { computed, nextTick, ref, useId, watch } from 'vue'
import type { UiTreeNodeContext, UiTreeViewBinding } from './view'

export function useUiTreeView<T>(binding: () => UiTreeViewBinding<T>) {
  const root = ref<HTMLElement>()
  const uid = useId()
  const focused = ref<string>()
  const statusId = (key?: string) =>
    `${uid}-status-${encodeURIComponent(key ?? '')}`
  const feedback = computed(() =>
    binding().statuses.filter((status) => status.key === undefined),
  )
  const attributes = computed(() => {
    const { field, label, selection, disabled, describedBy } = binding()
    return {
      ...(field ? { id: field.id } : {}),
      ...(label === undefined ? {} : { 'aria-label': label }),
      'aria-describedby': describedBy,
      'aria-invalid': field?.invalid || undefined,
      'aria-required': field?.required || undefined,
      'aria-multiselectable': selection === 'multiple' || undefined,
      'aria-disabled': disabled || undefined,
      'aria-busy':
        binding().statuses.some(
          (status) => status.key === undefined && status.busy,
        ) || undefined,
    }
  })
  const tree = () => root.value?.querySelector<HTMLElement>('[role=tree]')
  function row(key: string) {
    return Array.from(
      root.value?.querySelectorAll<HTMLElement>('[data-ui-tree-key]') ?? [],
    )
      .find((el) => el.dataset.uiTreeKey === key)
      ?.closest<HTMLElement>('[role=treeitem]')
  }
  function keyOf(target: EventTarget | null) {
    if (!(target instanceof Element)) return undefined
    const item = target.closest('[role=treeitem]')
    return item
      ? Array.from(
          item.querySelectorAll<HTMLElement>('[data-ui-tree-key]'),
        ).find((el) => el.closest('[role=treeitem]') === item)?.dataset
          .uiTreeKey
      : undefined
  }
  function syncTabStops() {
    if (!root.value) return
    const { visible, disabled, selection, describedBy } = binding()
    const active =
      visible.find(({ context }) => context.key === focused.value) ??
      visible.find(({ context }) => context.selected) ??
      visible[0]
    const nodes = new Map(visible.map((node) => [node.context.key, node]))
    const statuses = new Map(
      binding().statuses.map((status) => [status.key, status]),
    )
    for (const marker of root.value.querySelectorAll<HTMLElement>(
      '[data-ui-tree-key]',
    )) {
      const el = marker.closest<HTMLElement>('[role=treeitem]')
      if (!el) continue
      const key = marker.dataset.uiTreeKey!
      const node = nodes.get(key)
      el.tabIndex =
        !disabled && key !== undefined && key === active?.context.key ? 0 : -1
      if (node) {
        const { context } = node
        el.setAttribute('aria-label', context.label)
        if (context.expandable)
          el.setAttribute('aria-expanded', String(context.expanded))
        else el.removeAttribute('aria-expanded')
        const checkable = selection === 'multiple'
        const state = checkable ? 'aria-checked' : 'aria-selected'
        el.removeAttribute(checkable ? 'aria-selected' : 'aria-checked')
        if (context.selectable || context.selected || context.indeterminate)
          el.setAttribute(
            state,
            context.indeterminate ? 'mixed' : String(context.selected),
          )
        else el.removeAttribute(state)
        const detail = marker.ownerDocument.getElementById(
          `${uid}-end-${encodeURIComponent(key)}`,
        )
        const rowDescription = [
          describedBy,
          detail?.id,
          statuses.has(key) ? statusId(key) : undefined,
        ]
          .filter(Boolean)
          .join(' ')
        if (rowDescription) el.setAttribute('aria-describedby', rowDescription)
        else el.removeAttribute('aria-describedby')
        el.setAttribute('aria-level', String(context.depth))
        el.setAttribute('aria-setsize', String(node.siblings))
        el.setAttribute('aria-posinset', String(node.position))
        if (statuses.get(key)?.busy) el.setAttribute('aria-busy', 'true')
        else el.removeAttribute('aria-busy')
        if (context.disabled) el.setAttribute('aria-disabled', 'true')
        else el.removeAttribute('aria-disabled')
      }
    }
    const surface = tree()
    if (surface) surface.tabIndex = !disabled && !active ? 0 : -1
  }
  watch(
    () => binding().visible,
    async (visible, previous) => {
      const active = root.value?.ownerDocument.activeElement
      const wasInside = !!active && root.value?.contains(active)
      const key = focused.value
      if (key && !visible.some((node) => node.context.key === key)) {
        const index =
          previous?.findIndex((node) => node.context.key === key) ?? -1
        let ancestor = previous?.[index]?.parent
        while (
          ancestor &&
          !visible.some((node) => node.context.key === ancestor)
        )
          ancestor = previous?.find(
            (node) => node.context.key === ancestor,
          )?.parent
        focused.value =
          ancestor ??
          visible[Math.min(Math.max(index, 0), visible.length - 1)]?.context.key
        await nextTick()
        if (
          wasInside &&
          !binding().disabled &&
          root.value &&
          (!root.value.ownerDocument.activeElement ||
            root.value.ownerDocument.activeElement ===
              root.value.ownerDocument.body ||
            root.value.contains(root.value.ownerDocument.activeElement))
        )
          await focus()
      } else await nextTick()
      syncTabStops()
    },
    { immediate: true },
  )
  watch(root, syncTabStops, { flush: 'post' })
  watch(() => binding().describedBy, syncTabStops, { flush: 'post' })

  function focusIn(event: FocusEvent) {
    const key = keyOf(event.target)
    if (key !== undefined) {
      focused.value = key
      syncTabStops()
    }
  }
  function focusOut(event: FocusEvent) {
    if (!root.value?.contains(event.relatedTarget as Node | null))
      binding().leave()
  }
  function fromTree(event: Event) {
    return event.target instanceof Node && tree()?.contains(event.target)
  }
  function click(event: MouseEvent) {
    if (!fromTree(event)) return
    const { disabled, visible } = binding()
    const key = keyOf(event.target)
    if (
      disabled ||
      visible.some((node) => node.context.key === key && node.context.disabled)
    ) {
      event.preventDefault()
      event.stopPropagation()
    }
  }
  function check(key: string) {
    if (binding().disabled || binding().readonly) return
    row(key)?.focus()
    binding().choose(key)
  }
  function checkInput(event: Event, context: UiTreeNodeContext) {
    const input = event.currentTarget as HTMLInputElement
    // Native activation clears indeterminate even when the accepted state
    // stays mixed. Restore the controlled properties before updating the tree.
    input.checked = context.selected
    input.indeterminate = context.indeterminate
    check(context.key)
  }
  async function focus() {
    await nextTick()
    if (binding().disabled) return false
    const active =
      binding().visible.find((node) => node.context.key === focused.value) ??
      binding().visible.find((node) => node.context.selected) ??
      binding().visible[0]
    const target = (active && row(active.context.key)) ?? tree()
    target?.focus()
    return !!target && target.ownerDocument.activeElement === target
  }

  let prefix = ''
  let lastType = 0
  function keydown(event: KeyboardEvent) {
    if (!fromTree(event)) return
    const { visible, disabled, toggle, activate } = binding()
    if (disabled && event.key !== 'Tab') {
      event.preventDefault()
      event.stopPropagation()
      return
    }
    const key = keyOf(event.target)
    const index = visible.findIndex((node) => node.context.key === key)
    const node = visible[index]
    if (
      !node ||
      event.isComposing ||
      event.altKey ||
      event.metaKey ||
      event.ctrlKey
    )
      return
    const { context, parent } = node
    const rtl = root.value && getComputedStyle(root.value).direction === 'rtl'
    const forward = rtl ? 'ArrowLeft' : 'ArrowRight'
    const back = rtl ? 'ArrowRight' : 'ArrowLeft'
    let target: string | undefined
    switch (event.key) {
      case 'ArrowDown':
        target = visible[index + 1]?.context.key
        break
      case 'ArrowUp':
        target = visible[index - 1]?.context.key
        break
      case 'Home':
        target = visible[0]?.context.key
        break
      case 'End':
        target = visible.at(-1)?.context.key
        break
      case forward:
        if (context.expandable && !context.expanded) toggle(context.key, true)
        else if (context.expanded) target = node.children[0]?.context.key
        break
      case back:
        if (context.expanded) toggle(context.key, false)
        else target = parent
        break
      case ' ':
      case 'Enter':
        activate(context.key)
        break
      default: {
        if (event.key.length !== 1 || event.shiftKey) return
        const now = performance.now()
        prefix =
          (now - lastType < 650 ? prefix : '') + event.key.toLocaleLowerCase()
        lastType = now
        const order = [
          ...visible.slice(index + 1),
          ...visible.slice(0, index + 1),
        ]
        target = order.find((node) =>
          node.context.label.toLocaleLowerCase().startsWith(prefix),
        )?.context.key
        break
      }
    }
    event.preventDefault()
    event.stopPropagation()
    if (target !== undefined) row(target)?.focus()
  }

  return {
    root,
    uid,
    attributes,
    focus,
    focusIn,
    focusOut,
    click,
    check,
    checkInput,
    keyOf,
    keydown,
    syncTabStops,
    statusId,
    feedback,
  }
}
