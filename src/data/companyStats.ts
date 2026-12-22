import { projects } from './projects'

// Company figures. `note` puts each number in context: the experience is the
// founders' combined experience, not the age of the company (established 2018).
export const companyStatistics = [
  {
    id: 'experience',
    value: 20,
    suffix: '+',
    unit: { en: '', ar: '' },
    label: { en: 'Years of combined founders’ experience', ar: 'عامًا من خبرة المؤسسين مجتمعةً' },
    note: { en: 'Company established 2018', ar: 'تأسست الشركة عام ٢٠١٨' },
  },
  {
    id: 'projects',
    value: 80,
    suffix: '+',
    unit: { en: '', ar: '' },
    label: { en: 'Completed Projects', ar: 'مشروعًا منجزًا' },
    note: { en: `${projects.length} selected projects shown on this website`, ar: `${projects.length.toLocaleString('ar-EG')} مشروعًا مختارًا معروضًا في الموقع` },
  },
  {
    id: 'area',
    value: 110_000,
    suffix: '+',
    unit: { en: 'm²', ar: 'م²' },
    label: { en: 'Area Delivered', ar: 'متر مربع من الأعمال المنفذة' },
    note: null,
  },
] as const
