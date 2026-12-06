import type { UiControlViewBinding } from '../backend'
import type { VNode } from 'vue'

export interface UiTreeNodeContext {
  readonly key: string
  readonly label: string
  readonly depth: number
  readonly expandable: boolean
  readonly expanded: boolean
  readonly selected: boolean
  readonly indeterminate: boolean
  readonly selectable: boolean
  readonly disabled: boolean
}

export interface UiTreeSlotProps<T> {
  readonly item: T
  readonly context: UiTreeNodeContext
}

export interface UiTreeViewNode<T> extends UiTreeSlotProps<T> {
  readonly children: readonly UiTreeViewNode<T>[]
  readonly parent?: string
  readonly position: number
  readonly siblings: number
  readonly loading: boolean
}

export type UiTreeViewStatus = { readonly key?: string; readonly busy: true }

export interface UiTreeViewBinding<T> {
  readonly nodes: readonly UiTreeViewNode<T>[]
  readonly visible: readonly UiTreeViewNode<T>[]
  readonly expandedKeys: readonly string[]
  readonly selection: 'single' | 'multiple'
  readonly label?: string
  readonly describedBy?: string
  readonly empty: boolean
  readonly field?: UiControlViewBinding
  readonly disabled: boolean
  readonly readonly: boolean
  readonly statuses: readonly UiTreeViewStatus[]
  toggle(key: string, expanded: boolean): void
  activate(key: string): void
  choose(key: string): void
  leave(): void
}

export interface UiTreeViewSlots<T> {
  default?(scope: UiTreeSlotProps<T>): VNode[]
  icon?(scope: UiTreeSlotProps<T>): VNode[]
  end?(scope: UiTreeSlotProps<T>): VNode[]
  empty?(): VNode[]
  loading(scope: { id: string }): VNode[]
  feedback(scope: { id: string; status: UiTreeViewStatus }): VNode[]
}
