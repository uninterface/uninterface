import { h, inject, type FunctionalComponent, type InjectionKey } from 'vue'
import type { UiNavMenuViewBinding } from './index'

type RenderEnd = NonNullable<UiNavMenuViewBinding['renderEnd']>
export const navigationEntryEndKey: InjectionKey<() => RenderEnd | undefined> =
  Symbol('navigation entry end')

export function useUiNavEntryEnd() {
  return inject(navigationEntryEndKey, () => undefined)
}

export const UiNavEntryEnd: FunctionalComponent<{
  id: string
  entry: Parameters<RenderEnd>[0]['entry']
  renderEnd: RenderEnd
}> = ({ id, entry, renderEnd }) =>
  h('span', { id, class: 'ui-nav-entry-end' }, renderEnd({ entry }))

UiNavEntryEnd.props = ['id', 'entry', 'renderEnd']
