/** تعريف الوحدات: المعرّف في المسار + العناوين والمحتوى التجريبي */
export const UNIT_IDS = ['events', 'behavior', 'reporting', 'distribution']

export const UNIT_CONFIG = {
  events: {
    title: 'تنبؤ الأحداث',
    documentTitle: 'شاهين — تنبؤ الأحداث',
    iconFile: 'mobile_3257780 2.png',
    blurb: 'استشراف مخاطر وأنماط زمنية ومناطقية لدعم التخطيط المسبق.',
    intro:
      'عرض تجريبي لتحليل الأنماط الزمنية والمناطقية لاستشراف المخاطر المحتملة ودعم التخطيط الاستباقي.',
    stats: [
      { label: 'تنبيهات نشطة', value: '—' },
      { label: 'مناطق مراقبة', value: '—' },
      { label: 'آخر تحديث', value: 'تجريبي' },
    ],
    rows: [
      { zone: 'شمال الرياض', level: 'منخفض', note: 'لا بيانات حقيقية' },
      { zone: 'وسط الرياض', level: 'متوسط', note: 'واجهة فقط' },
      { zone: 'شرق الرياض', level: 'منخفض', note: 'ربط لاحق بالخادم' },
    ],
  },
  behavior: {
    title: 'مراقبة السلوك',
    documentTitle: 'شاهين — مراقبة السلوك',
    iconFile: 'mobile_3257780 4.png',
    blurb: 'متابعة مؤشرات السلوك والنطاقات ضمن لوحة موحّدة.',
    intro:
      'واجهة تجريبية لمراجعة مؤشرات السلوك المجمّعة (بدون بيانات فعلية) تمهيداً لربط مصادر البيانات لاحقاً.',
    stats: [
      { label: 'مؤشرات تُراقب', value: '—' },
      { label: 'حالات مسجّلة', value: '—' },
      { label: 'الوضع', value: 'تجريبي' },
    ],
    rows: [
      { zone: 'نطاق أ', level: 'عادي', note: 'عرض وهمي' },
      { zone: 'نطاق ب', level: 'انتباه', note: 'عرض وهمي' },
      { zone: 'نطاق ج', level: 'عادي', note: 'عرض وهمي' },
    ],
  },
  reporting: {
    title: 'وحدة الإبلاغ',
    documentTitle: 'شاهين — وحدة الإبلاغ',
    iconFile: 'mobile_3257780 3.png',
    blurb: 'تجميع وعرض البلاغات مع حالات المعالجة (واجهة تجريبية).',
    intro:
      'صفحة تجريبية لتجميع البلاغات وعرضها؛ يمكن لاحقاً ربطها بنماذج الإدخال وقواعد البيانات.',
    stats: [
      { label: 'بلاغات مفتوحة', value: '—' },
      { label: 'مغلقة اليوم', value: '—' },
      { label: 'الأولوية', value: 'تجريبي' },
    ],
    rows: [
      { zone: 'بلاغ #101', level: 'قيد المراجعة', note: 'واجهة فقط' },
      { zone: 'بلاغ #102', level: 'مستلم', note: 'واجهة فقط' },
      { zone: 'بلاغ #103', level: 'مغلق', note: 'واجهة فقط' },
    ],
  },
  distribution: {
    title: 'التوزيع الأمني AI',
    documentTitle: 'شاهين — التوزيع الأمني AI',
    iconFile: 'Group 2.png',
    blurb: 'اقتراحات توزيع موارد أمنية مدعومة بنماذج (غير مفعّلة بعد).',
    intro:
      'عرض تجريبي لاقتراحات توزيع الموارد الأمنية؛ التنفيذ الحقيقي يتطلب نماذج وواجهات برمجة خلفية.',
    stats: [
      { label: 'توصيات جاهزة', value: '—' },
      { label: 'وحدات ميدانية', value: '—' },
      { label: 'النموذج', value: 'غير مفعّل' },
    ],
    rows: [
      { zone: 'توصية أ', level: 'عالية', note: 'محاكاة' },
      { zone: 'توصية ب', level: 'متوسطة', note: 'محاكاة' },
      { zone: 'توصية ج', level: 'منخفضة', note: 'محاكاة' },
    ],
  },
}

export function getUnitConfig(unitId) {
  return UNIT_CONFIG[unitId] ?? null
}

/** قائمة الوحدات للرئيسية والشريط الجانبي */
export function listUnits() {
  return UNIT_IDS.map((id) => ({
    id,
    title: UNIT_CONFIG[id].title,
    iconFile: UNIT_CONFIG[id].iconFile,
    blurb: UNIT_CONFIG[id].blurb,
  }))
}
