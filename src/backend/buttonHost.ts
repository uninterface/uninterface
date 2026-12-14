import {
  defineComponent,
  h,
  inject,
  provide,
  onMounted,
  onBeforeUnmount,
  shallowReactive,
  type InjectionKey,
  type VNode,
} from 'vue'

// Toolkit groups use direct-child and first/last-child selectors. Keep each
// button's persistent live region outside the joined row and its busy target.
const groupKey: InjectionKey<Map<symbol, () => VNode>> = Symbol('button group')

export function inButtonGroup() {
  return Boolean(inject(groupKey, undefined))
}

export const UiButtonGroupHost = /* @__PURE__ */ defineComponent({
  name: 'UiButtonGroupHost',
  setup(_, { slots }) {
    const statuses = shallowReactive(new Map<symbol, () => VNode>())
    provide(groupKey, statuses)
    return () =>
      h('div', { role: 'group' }, [
        slots.default?.(),
        ...Array.from(statuses.values(), (render) => render()),
      ])
  },
})

export const UiButtonHost = /* @__PURE__ */ defineComponent({
  name: 'UiButtonHost',
  inheritAttrs: false,
  props: {
    status: { type: String, required: true },
    statusClass: { type: String, required: true },
  },
  setup(props, { attrs, slots }) {
    const group = inject(groupKey, undefined)
    const id = Symbol()
    const status = () =>
      h(
        'span',
        {
          key: id,
          class: props.statusClass,
          role: 'status',
          'aria-live': 'polite',
        },
        props.status,
      )
    if (group) {
      // Register after hydration so the first render agrees with the server.
      onMounted(() => group.set(id, status))
      onBeforeUnmount(() => group.delete(id))
      return () => slots.default?.()
    }
    return () => h('span', attrs, [slots.default?.(), status()])
  },
})
