<script lang="ts">
  import {
    defineComponent,
    getCurrentInstance,
    h,
    ref,
    type PropType,
    type SlotsType,
    type VNode,
  } from 'vue'
  import { uiBackend } from '@uninterface/backend'
  import View from '@uninterface/backend/UiToggleButton.vue'
  import type { UiFocusHandle, UiToggleButtonViewProps } from '../backend'
  import { assertUiCapabilities } from '../backend/capabilities'
  import { uiNativeAttributes } from '../backend/targetAttributes'
  import type { UiToggleButtonBinding } from '../bindings/toggleButton'
  import { useMessages } from '../i18n/messages'
  import {
    defineUiInputFrameContract,
    useUiInputFrameParticipant,
  } from '../input-frame/participation'
  import { assertThemeColor, type UiThemeColor } from '../presentation/theme'
  import { hasRegionContent } from '../layout/regions'
  import { zOrderProps } from '../stacking/props'
  import { useZComponent } from '../stacking/runtime'
  import { provideStrategyView, useUiStrategyNode } from '../strategy/context'
  import { focusControl } from './internal/focus'
  import {
    withoutTargetAttributes,
    withoutViewListeners,
  } from './internal/view-listeners'

  export default defineComponent({
    name: 'UiToggleButton',
    inheritAttrs: false,
    uiInputFrame: defineUiInputFrameContract({ role: 'action' }),
    props: {
      ...zOrderProps,
      modelValue: { type: Boolean, default: undefined },
      binding: Object as PropType<UiToggleButtonBinding>,
      readonly: Boolean,
      disabled: Boolean,
      loading: { type: Boolean, default: undefined },
      allowWhenReadonly: Boolean,
      color: String as PropType<UiThemeColor>,
      iconOnly: Boolean,
    },
    slots: Object as SlotsType<{
      default?: () => VNode[]
      icon?: () => VNode[]
    }>,
    emits: { 'update:modelValue': (_value: boolean) => true },
    expose: ['focus'],
    setup(props, { attrs, slots, emit }) {
      useZComponent()
      provideStrategyView(useUiStrategyNode('button'))
      const inputFrame = useUiInputFrameParticipant()
      const messages = useMessages()
      const instance = getCurrentInstance()!
      const view = ref<UiFocusHandle>()
      function buttonAttributes() {
        return withoutTargetAttributes(
          withoutViewListeners(uiNativeAttributes(attrs, 'button'), [
            'click',
            'change',
          ]),
          [
            'role',
            'form',
            'name',
            'value',
            'data-state',
            'data-ui-readonly',
            'aria-pressed',
            'aria-disabled',
            'aria-readonly',
            'aria-busy',
            ...(props.readonly ? ['tabindex', 'autofocus'] : []),
          ],
        )
      }

      function viewProps(): Omit<UiToggleButtonViewProps, 'iconOnly'> {
        const bound = props.binding
        const listeners = instance.vnode.props
        if ('variant' in attrs)
          throw new Error(
            'UiToggleButton: variant is not supported. Use icon-only to hide the label.',
          )
        if (listeners?.onClick || listeners?.onClickOnce)
          throw new Error(
            'UiToggleButton: use v-model or a binding instead of @click.',
          )
        if (bound) {
          if (
            props.modelValue !== undefined ||
            props.loading !== undefined ||
            listeners?.['onUpdate:modelValue'] ||
            listeners?.['onUpdate:modelValueOnce']
          )
            throw new Error(
              'UiToggleButton: binding owns value, loading and activation.',
            )
          if (
            bound.target !== 'toggleButton' ||
            typeof bound.activate !== 'function' ||
            typeof bound.disabled !== 'boolean' ||
            typeof bound.loading !== 'boolean'
          )
            throw new Error('UiToggleButton: invalid toggle button binding.')
        }
        const pressed = bound ? bound.value : props.modelValue
        if (typeof pressed !== 'boolean')
          throw new Error(
            'UiToggleButton requires a boolean modelValue or binding value.',
          )
        const required = ['actions.v1', 'button.toggle.v1', 'control.focus.v1']
        if (props.color !== undefined) {
          assertThemeColor(uiBackend, props.color)
          required.push('button.color.v1')
        }
        if (slots.icon) required.push('button.icon.v1')
        if (bound || props.loading !== undefined)
          required.push('button.loading.v1')
        assertUiCapabilities(uiBackend, required)
        const loading = bound?.loading ?? props.loading ?? false
        return {
          pressed,
          readonly: props.readonly,
          frame: inputFrame?.frame,
          color: props.color,
          loading,
          loadingLabel: messages.value.loading,
          disabled: Boolean(
            loading ||
              props.disabled ||
              bound?.disabled ||
              inputFrame?.binding.value.disabled ||
              (inputFrame?.readonly.value && !props.allowWhenReadonly),
          ),
        }
      }

      function request(next: boolean) {
        // Re-read producer restrictions even before pending markup has rendered.
        const current = viewProps()
        if (current.readonly || current.disabled || next === current.pressed)
          return
        if (props.binding) return props.binding.activate(next)
        emit('update:modelValue', next)
      }

      return {
        focus: () =>
          focusControl(view, () => props.readonly || viewProps().disabled),
        renderButton() {
          // Resolve the slot once per render. A conditional icon can disappear
          // while the slot function remains present. Never invoke it during focus or activation.
          const icon = slots.icon?.() ?? []
          const hasIcon = hasRegionContent(icon)
          return h(
            View,
            {
              ...buttonAttributes(),
              ...viewProps(),
              iconOnly: props.iconOnly && hasIcon,
              ref: view,
              onRequest: request,
            },
            {
              default: slots.default,
              ...(hasIcon ? { icon: () => icon } : {}),
            },
          )
        },
      }
    },
    render() {
      return this.renderButton()
    },
  })
</script>
