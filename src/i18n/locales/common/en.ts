import type { CorePack } from '../../packs'

export default {
  ok: 'OK',
  cancel: 'Cancel',
  close: 'Close',
  retry: 'Retry',
  required: 'Required',
  loadingIndicator: 'Loading…',
  loading: 'In progress',
  emptyMessage: 'No items.',
  emptyNoMatch: 'No matching items.',
  emptyError: 'Items could not be loaded.',
  clearSelection: 'Clear selection',
} satisfies CorePack<'common'>
