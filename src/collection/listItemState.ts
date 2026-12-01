import { inject, provide, type InjectionKey } from 'vue'
import type { UiListItemContext } from '../bindings/list'

const itemKey: InjectionKey<UiListItemContext<unknown> | undefined> = Symbol(
  'uninterface.list.item',
)
const cardItemKey: InjectionKey<UiListItemContext<unknown>> = Symbol(
  'uninterface.list.card-item',
)

export function provideUiListItemState(item?: UiListItemContext<unknown>) {
  provide(itemKey, item)
}

export function useUiListItemState() {
  return inject(itemKey, undefined)
}

export function useUiListCardItem() {
  const item = useUiListItemState()
  // One surface per path displays the row state. Descendants can still query it.
  if (!item || item === inject(cardItemKey, undefined)) return undefined
  provide(cardItemKey, item)
  return item
}
