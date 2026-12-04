import { nextTick, type Ref } from 'vue'
import type { UiFocusHandle } from '../../backend'

export async function focusControl(
  view: Ref<UiFocusHandle | undefined>,
  disabled: () => boolean,
): Promise<boolean | null> {
  await nextTick()
  const target = view.value
  if (!target || disabled()) return false
  const result = await target.focus()
  return disabled() || view.value !== target ? false : result
}
