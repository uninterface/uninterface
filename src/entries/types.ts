import type { UiTextSource } from '../text/source'
import type { VNodeChild } from 'vue'
import type { UiThemeColor } from '../presentation/theme'
import type { UiIconName } from '../icons/catalogue'

interface EntryIdentity {
  key: string
}
interface EntryDescription extends EntryIdentity {
  label: UiTextSource
  description?: UiTextSource
  render?: () => VNodeChild
  icon?: { name: UiIconName; tone?: UiThemeColor }
}
export type UiEntry<P = unknown> =
  | (EntryDescription & {
      kind?: 'item'
      color?: UiThemeColor
      disabled?: boolean
      shortcut?: UiTextSource
      href?: string
      payload?: P
    })
  | (EntryDescription & {
      kind: 'submenu'
      disabled?: boolean
      children: UiEntrySource<P>
    })
  | (EntryDescription & { kind: 'group'; entries: readonly UiEntry<P>[] })
  | (EntryIdentity & { kind: 'separator' })

export type UiEntrySource<P = unknown> =
  | readonly UiEntry<P>[]
  | ((request: {
      signal: AbortSignal
      query: string
    }) => readonly UiEntry<P>[] | Promise<readonly UiEntry<P>[]>)

export interface UiEntryCollection<P = unknown> {
  readonly entries: readonly UiEntry<P>[]
  readonly status: 'idle' | 'loading' | 'ready' | 'refreshing' | 'error'
  readonly error: Error | null
  readonly query: string
}

export interface UiEntrySelection {
  readonly key: string
  readonly mode: 'single' | 'multiple'
  /** Omit for all ordinary items. Scopes must not overlap. */
  readonly keys?: readonly string[]
  readonly selectedKeys?: readonly string[]
}
