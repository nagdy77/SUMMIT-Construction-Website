import type { LocalizedProjectCopy, ProjectRecord } from './projects'

// Projects taken off the website at the client's request. Nothing imports this file, so none of it is published.
// To restore a project:
// 1. Remove `archived: true` from its entry in scripts/prepare-project-portfolio-media.mjs and run that script with --only=<slug>.
// 2. Move its record back to projects.ts with `images: projectMedia['<slug>']`, and its SEO text back to portfolio.ts.
export const archivedProjects: readonly ProjectRecord[] = [
  // Archived 18 December 2026.
  {
    id: 'wajha-office', slug: 'wajha-office', title: { en: 'Wajha Development Head Office', ar: 'المقر الرئيسي لشركة واجهة للتطوير' }, category: 'Retail Fit-Out',
    inboxFolder: 'public/assets/projects/portfolio/Wajha Office/', historicalBackground: null,
    sourceOverview: 'SUMMIT Construction was entrusted with the task of outfitting the offices of Wajha Development—a testament to the trust placed in our company and our expertise in the field of interior finishing.\n\nWorking with a formidable client like Wajha Development is a significant milestone for us.',
    publicOverview: {
      en: 'SUMMIT Construction was entrusted with fitting out the offices of Wajha Development—a testament to the trust placed in our company and to our expertise in interior finishing.\n\nWorking with a client of Wajha Development’s stature is a significant milestone for us.',
      ar: 'كُلّفت سوميت للإنشاءات بتجهيز مكاتب شركة واجهة للتطوير وتشطيبها، بما يعكس الثقة التي حظيت بها شركتنا وخبرتنا في مجال التشطيبات الداخلية.\n\nويمثل العمل مع عميل بمكانة واجهة للتطوير محطة مهمة في مسيرتنا.',
    },
    specifications: {
      // Arabic company name is a provisional translation pending official confirmation.
      client: { en: 'Wajha Development Offices', ar: 'مكاتب واجهة للتطوير' },
      scope: { en: 'Full finishing', ar: 'تشطيب كامل' },
      location: { en: 'Soma Bay – Red Sea', ar: 'سوما باي – البحر الأحمر' },
      projectDuration: { en: '2 weeks', ar: 'أسبوعان' },
    },
    contentStatus: 'source-supplied', reviewNotes: [], pendingMedia: false, images: [],
  },
]

export const archivedProjectSeo: Readonly<Record<string, { title: LocalizedProjectCopy; description: LocalizedProjectCopy }>> = {
  'wajha-office': {
    title: {
      en: 'Wajha Development Head Office Fit-Out | SUMMIT',
      ar: 'تشطيب المقر الرئيسي لشركة واجهة للتطوير | سوميت',
    },
    description: {
      en: 'SUMMIT Construction was entrusted with the full finishing of the Wajha Development Head Office at Soma Bay on the Red Sea, over a two-week duration.',
      ar: 'كُلّفت سوميت للإنشاءات بالتشطيب الكامل للمقر الرئيسي لشركة واجهة للتطوير في سوما باي على البحر الأحمر، خلال مدة تنفيذ أسبوعين.',
    },
  },
}
