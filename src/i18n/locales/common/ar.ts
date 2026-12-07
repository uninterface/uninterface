import type { CorePack } from '../../packs'

export default {
  ok: 'موافق',
  cancel: 'إلغاء',
  close: 'إغلاق',
  retry: 'إعادة المحاولة',
  required: 'مطلوب',
  loadingIndicator: 'جارٍ التحميل…',
  loading: 'جارٍ التنفيذ',
  emptyMessage: 'لا توجد عناصر.',
  emptyNoMatch: 'لا توجد عناصر مطابقة.',
  emptyError: 'تعذر تحميل العناصر.',
  clearSelection: 'مسح التحديد',
} satisfies CorePack<'common'>
