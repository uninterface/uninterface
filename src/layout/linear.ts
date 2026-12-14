import {
  checkAllocation,
  type UiLayoutDivision,
  type UiDivisionBinding,
} from './division'
import { participatesInLayout } from '../components/internal/participation'
import type { UiZLayoutProps } from '../stacking/authoring'
import { Comment, Fragment, Text, type VNode } from 'vue'

export interface UiLayoutOptions {
  direction?: 'horizontal' | 'vertical'
  align?: 'start' | 'center' | 'end' | 'stretch' | 'baseline'
  division?: UiLayoutDivision
  width?: 'content' | 'full'
  height?: 'content' | 'full'
  wrap?: boolean
  scroll?: 'none' | 'horizontal' | 'vertical' | 'both'
}
export interface UiLayoutProps extends UiLayoutOptions, UiZLayoutProps {
  inline?: boolean
  'aria-label'?: string
}
export interface UiResolvedLayout {
  direction: 'horizontal' | 'vertical'
  align: 'start' | 'center' | 'end' | 'stretch' | 'baseline'
  division: Exclude<UiLayoutDivision, UiDivisionBinding>
  width: 'content' | 'full'
  height: 'content' | 'full'
  wrap: boolean
  scroll: 'none' | 'horizontal' | 'vertical' | 'both'
}
const defaults: UiResolvedLayout = {
  direction: 'vertical',
  align: 'stretch',
  division: 'content',
  width: 'full',
  height: 'content',
  wrap: false,
  scroll: 'none',
}
const keys = Object.keys(defaults) as (keyof UiLayoutOptions)[]
function fail(message: string): never {
  throw new Error(`UiLayout: ${message}`)
}

export function resolveLayout(
  props: UiLayoutProps,
  count: number,
  itemKeys?: ReadonlyMap<number, string>,
): UiResolvedLayout {
  const result = { ...defaults }
  for (const key of keys) {
    if (props[key] !== undefined) Object.assign(result, { [key]: props[key] })
  }
  for (const [key, allowed] of Object.entries({
    direction: ['horizontal', 'vertical'],
    align: ['start', 'center', 'end', 'stretch', 'baseline'],
    width: ['content', 'full'],
    height: ['content', 'full'],
    scroll: ['none', 'horizontal', 'vertical', 'both'],
  })) {
    if (!allowed.includes(result[key as 'direction']))
      fail(`unsupported ${key}.`)
  }
  if (result.align === 'baseline' && result.direction !== 'horizontal')
    fail('baseline alignment requires a horizontal layout.')
  if (typeof result.wrap !== 'boolean') fail('wrap must be a boolean.')
  const division = result.division
  if (Array.isArray(division)) {
    if (division.length !== count)
      fail('division must have one entry per participating child.')
    for (const [index, value] of division.entries())
      checkAllocation(value, itemKeys?.get(index) ?? String(index))
  } else if (
    division !== 'content' &&
    division !== 'preferred' &&
    division !== 'equal'
  )
    fail('unsupported division.')
  function rule(message: string, index: number) {
    const key = itemKeys?.get(index)
    fail(key ? 'item "' + key + '": ' + message : message)
  }
  const share = Array.isArray(division)
    ? division.findIndex((v) => typeof v === 'number')
    : -1
  if (
    (division === 'equal' || share >= 0) &&
    result[result.direction === 'horizontal' ? 'width' : 'height'] !== 'full'
  ) {
    rule(
      'proportional division requires full extent on the arrangement axis.',
      share,
    )
  }
  if (
    result.wrap &&
    (result.direction !== 'horizontal' || division !== 'content')
  ) {
    rule(
      'wrapping requires horizontal content division.',
      Array.isArray(division) ? division.findIndex((v) => v !== 'content') : -1,
    )
  }
  if (result.scroll !== 'none' && !props['aria-label']?.trim())
    fail('a scroll region requires a meaningful aria-label.')
  if (['vertical', 'both'].includes(result.scroll) && result.height !== 'full')
    fail('vertical scrolling requires full height in a bounded parent.')
  if (['horizontal', 'both'].includes(result.scroll) && result.width !== 'full')
    fail('horizontal scrolling requires full width.')
  return result
}

/** Fragments and v-for are transparent; hidden/comment-only children take no share. */
export function layoutChildren(
  children: VNode[],
  symbolKeys = new Map<symbol, number>(),
): { key: string; node: VNode }[] {
  const result: { key: string; node: VNode }[] = []
  function visit(nodes: VNode[], prefix: string) {
    nodes.forEach((node, index) => {
      let identity = node.key
      if (typeof identity === 'symbol') {
        if (!symbolKeys.has(identity)) symbolKeys.set(identity, symbolKeys.size)
        identity = symbolKeys.get(identity)!
      }
      const part =
        node.key == null
          ? ['position', index]
          : ['key', typeof node.key, identity]
      const key = `${prefix}/${encodeURIComponent(JSON.stringify(part))}`
      if (node.type === Fragment) visit(node.children as VNode[], key)
      else if (
        node.type !== Comment &&
        participatesInLayout(node) &&
        !(node.type === Text && !String(node.children).trim())
      )
        result.push({ key, node })
    })
  }
  visit(children, '')
  if (new Set(result.map((item) => item.key)).size !== result.length)
    fail('child keys must be unique.')
  return result
}
