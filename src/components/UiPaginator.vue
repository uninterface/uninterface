<script setup lang="ts">
  import { useZComponent } from '../stacking/runtime'
  import type { UiZOrderProps } from '../stacking/authoring'
  useZComponent()

  import { computed } from 'vue'
  import View from '@uninterface/backend/UiPaginator.vue'
  import { uiBackend } from '@uninterface/backend'
  import { assertUiCapabilities } from '../backend/capabilities'
  import type { UiPaginatorBinding } from '../bindings/list'
  import type { UiPaginatorViewProps } from '../backend/collection'
  import { useMessages } from '../i18n/messages'
  import { useUiStrategyNode, provideStrategyView } from '../strategy/context'
  defineOptions({ inheritAttrs: false })
  const props = defineProps<
    UiZOrderProps & {
      binding: UiPaginatorBinding
      ariaLabel?: string
    }
  >()
  provideStrategyView(useUiStrategyNode('paginator'))
  assertUiCapabilities(uiBackend, ['paginator.view.v1'])
  const messages = useMessages('collections')
  const view = computed<UiPaginatorViewProps>(() => {
    const b = props.binding,
      m = messages.value
    if (b.target !== 'paginator')
      throw new Error('UiPaginator requires a paginator binding.')
    if (!props.ariaLabel?.trim())
      throw new Error('UiPaginator requires a meaningful aria-label.')
    // The navigator uses accepted bounds even while the result area hides rows.
    const accepted = b.accepted
    const pageCount = b.pageCount
    const hasPage = accepted !== undefined && pageCount !== 0
    const page =
      hasPage && accepted.kind === 'numbered' ? accepted.number : undefined
    const canFirst =
      hasPage &&
      b.canFirst &&
      !b.pending &&
      (page !== undefined
        ? page > 1
        : accepted.kind === 'cursor' &&
          (accepted.cursor !== null || b.error !== null))
    return {
      label: props.ariaLabel,
      pending: b.pending,
      firstLabel: m.pageFirst,
      previousLabel: m.pagePrevious,
      nextLabel: m.pageNext,
      lastLabel: m.pageLast,
      pageLabel:
        page === undefined ? '' : m.pageNumber.replace('{page}', String(page)),
      canFirst,
      canLast:
        b.canJump &&
        !b.pending &&
        page !== undefined &&
        pageCount !== undefined &&
        page < pageCount,
      canPrevious: hasPage && b.canPrevious,
      canNext: hasPage && b.canNext,
      canJump: hasPage && b.canJump,
      page,
      pageCount,
      total: b.total,
      acceptedPageSize: accepted?.size ?? b.requested.size,
      first: () => (canFirst ? b.first() : Promise.resolve(false)),
      previous: () => b.previous(),
      next: () => b.next(),
      last: () =>
        b.pending ||
        !b.canJump ||
        b.pageCount === undefined ||
        b.pageCount === 0 ||
        (b.accepted?.kind === 'numbered' && b.accepted.number === b.pageCount)
          ? Promise.resolve(false)
          : b.goTo(b.pageCount),
      goTo: (page) =>
        b.pending ||
        (b.accepted?.kind === 'numbered' && page === b.accepted.number)
          ? Promise.resolve(false)
          : b.goTo(page),
      pageName: (page) => m.pageNumber.replace('{page}', String(page)),
    }
  })
  const messagesReady = messages.ready
</script>
<template>
  <View
    v-if="messagesReady"
    v-bind="{ ...$attrs, ...view }"
  />
</template>
