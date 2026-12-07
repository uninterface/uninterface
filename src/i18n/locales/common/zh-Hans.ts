import type { CorePack } from '../../packs'

export default {
  ok: '确定',
  cancel: '取消',
  close: '关闭',
  retry: '重试',
  required: '必填',
  loadingIndicator: '正在加载…',
  loading: '正在处理',
  emptyMessage: '没有项目。',
  emptyNoMatch: '没有匹配的项目。',
  emptyError: '无法加载项目。',
  clearSelection: '清除选择',
} satisfies CorePack<'common'>
