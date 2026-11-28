// Provisional launch figures. Update values here once the client confirms them.
export const companyStatistics = [
  {
    id: 'experience',
    value: 20,
    suffix: '+',
    unit: { en: '', ar: '' },
    label: { en: 'Years of Experience', ar: 'سنوات من الخبرة' },
  },
  {
    id: 'projects',
    value: 80,
    suffix: '+',
    unit: { en: '', ar: '' },
    label: { en: 'Completed Projects', ar: 'مشروعًا منجزًا' },
  },
  {
    id: 'area',
    value: 110_000,
    suffix: '+',
    unit: { en: 'm²', ar: 'م²' },
    label: { en: 'Area Delivered', ar: 'متر مربع من الأعمال المنفذة' },
  },
] as const
