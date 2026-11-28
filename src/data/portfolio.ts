import { projects, type LocalizedProjectValue, type ProjectCategory, type ProjectContentStatus, type ProjectRecord } from './projects'

export type Locale = 'en' | 'ar'
export type { ProjectCategory }
export type ProjectState = 'published' | 'pending-media' | 'awaiting-client-correction'

export type PortfolioImage = {
  src: string
  srcSet?: string
  alt: Record<Locale, string>
  fit?: 'cover' | 'contain'
  position?: string
  width?: number
  height?: number
}

export type PortfolioProject = {
  id: string
  slug: string
  title: Record<Locale, string>
  sourceFolder: string
  state: ProjectState
  category: ProjectCategory
  categoryStatus: 'confirmed' | 'tentative'
  location: Record<Locale, string> | null
  client: Record<Locale, string> | null
  description: Record<Locale, string> | null
  summary: Record<Locale, string> | null
  detailsNote: Record<Locale, string> | null
  historicalBackground: Record<Locale, string> | null
  scope: Record<Locale, string[]>
  duration: Record<Locale, string> | null
  bua: string | null
  year: string | null
  cover: PortfolioImage | null
  gallery: PortfolioImage[]
  pendingMedia: boolean
  contentStatus: ProjectContentStatus
  hasApprovedArabic: boolean
  seo: { title: Record<Locale, string>; description: Record<Locale, string> }
  approvalNeeds: string[]
}

const projectSeoOverrides: Partial<Record<string, {
  title: Partial<Record<Locale, string>>
  description: Partial<Record<Locale, string>>
}>> = {
  'mohamed-ali-palace': {
    title: {
      en: 'Mohamed Ali Palace Marble Restoration | SUMMIT Construction',
      ar: 'ترميم رخام قصر محمد علي | سوميت للإنشاءات',
    },
    description: {
      en: 'SUMMIT restored about 4,000 m² of Italian Carrara marble at Al-Fasqiya Palace in Shubra El-Kheima with partner The Stone Shop.',
      ar: 'رممت سوميت نحو 4000 م² من رخام كرارا الإيطالي في قصر الفسقية بشبرا الخيمة، بالتعاون مع The Stone Shop.',
    },
  },
  'beit-al-razzaz': {
    title: {
      en: 'Beit Al-Razzaz Heritage Restoration | SUMMIT Construction',
      ar: 'ترميم بيت الرزاز | سوميت للإنشاءات',
    },
    description: {
      en: 'Explore SUMMIT’s structural repair, adaptive reuse and restoration work on the eastern side of Beit Al-Razzaz in Al Darb Al Ahmar, Cairo.',
      ar: 'تعرف على أعمال سوميت للإصلاح الإنشائي وإعادة التوظيف والترميم في الجزء الشرقي من بيت الرزاز بالدرب الأحمر في القاهرة.',
    },
  },
  'safi-al-din-gowhar': {
    title: {
      en: 'Safi Al-Din Jawhar Dewatering | SUMMIT Construction',
      ar: 'نظام خفض المياه بقبة صفي الدين جوهر | سوميت',
    },
    description: {
      en: 'Explore SUMMIT’s specialist dewatering system for the historic Safi Al-Din Jawhar dome on Al-Saliba Street in Cairo.',
      ar: 'تعرف على تنفيذ سوميت لنظام خفض منسوب المياه بقبة صفي الدين جوهر التاريخية في شارع الصليبة بالقاهرة.',
    },
  },
  'st-andrews-church': {
    title: {
      en: 'St. Andrews Church Structural Restoration | SUMMIT',
      ar: 'الترميم الإنشائي لكنيسة سانت أندروز | سوميت',
    },
    description: {
      en: 'SUMMIT carried out structural restoration and reinforcement works for the floor of the main prayer hall at St. Andrews Church in Cairo.',
      ar: 'نفذت سوميت أعمال الترميم والتدعيم الإنشائي لأرضية قاعة الصلاة الرئيسية بكنيسة سانت أندروز في القاهرة.',
    },
  },
  'new-capital-administrations-district': {
    title: {
      en: 'Transportation Ministry Marble Works | SUMMIT Construction',
      ar: 'أعمال رخام وزارة النقل | سوميت للإنشاءات',
    },
    description: {
      en: 'SUMMIT delivered mechanical marble installation for the Transportation Ministry elevations in the New Administrative Capital for GAMA Construction.',
      ar: 'نفذت سوميت أعمال التركيب الميكانيكي للرخام بواجهات وزارة النقل في العاصمة الإدارية الجديدة لصالح جاما للإنشاءات.',
    },
  },
  'stream-3': {
    title: {
      en: 'Stream 3 Finishing Works | SUMMIT Construction',
      ar: 'أعمال تشطيبات ستريم 3 | سوميت للإنشاءات',
    },
    description: {
      en: 'SUMMIT completed full finishing works for one Stream 3 building in Cairo Festival City for GAMA Construction.',
      ar: 'نفذت سوميت أعمال التشطيب الكامل لمبنى واحد في مشروع ستريم 3 بكايرو فيستيفال سيتي لصالح جاما للإنشاءات.',
    },
  },
  'oriana-cairo-festival-city': {
    title: {
      en: 'Oriana Villas External Finishing | SUMMIT Construction',
      ar: 'التشطيبات الخارجية لفلل أوريانا | سوميت',
    },
    description: {
      en: 'SUMMIT delivered external finishing works for 12 villas at Oriana Villas 3 in Cairo Festival City for GAMA Construction.',
      ar: 'نفذت سوميت أعمال التشطيبات الخارجية لعدد 12 فيلا في أوريانا فيلاز 3 بكايرو فيستيفال سيتي لصالح جاما للإنشاءات.',
    },
  },
  alto: {
    title: {
      en: 'Uptown Cairo – Alto Finishing | SUMMIT Construction',
      ar: 'تشطيبات أب تاون كايرو – ألتو | سوميت',
    },
    description: {
      en: 'SUMMIT delivered finishing works for two buildings in the Alto development at Uptown Cairo for ACC.',
      ar: 'نفذت سوميت أعمال التشطيبات لمبنيين في مشروع ألتو بأب تاون كايرو لصالح شركة ACC.',
    },
  },
  'lakeview-residence': {
    title: {
      en: 'Lakeview Residence Turnkey Finishing | SUMMIT Construction',
      ar: 'تشطيبات ليك فيو ريزيدنس المتكاملة | سوميت',
    },
    description: {
      en: 'SUMMIT carried out turnkey finishing works for a residential fit-out project at Lakeview Residence in the Fifth Settlement, New Cairo.',
      ar: 'نفذت سوميت أعمال التشطيبات المتكاملة لمشروع سكني في ليك فيو ريزيدنس بالتجمع الخامس في القاهرة الجديدة.',
    },
  },
  marvel: {
    title: {
      en: 'Marvel Residential Fit-Out | SUMMIT Construction',
      ar: 'تشطيبات سكنية في كمبوند مارفل | سوميت',
    },
    description: {
      en: 'Explore SUMMIT’s turnkey residential finishing work for an apartment at Marvel Compound in the Fifth Settlement.',
      ar: 'تعرف على أعمال سوميت للتشطيبات السكنية المتكاملة لشقة في كمبوند مارفل بالتجمع الخامس.',
    },
  },
  bcbg: {
    title: { en: 'BCBG Retail Fit-Out | SUMMIT Construction' },
    description: { en: 'SUMMIT delivered full finishing and MEP works for the BCBG retail project at Mall of Arabia in collaboration with Fashion International Group.' },
  },
  desigual: {
    title: { en: 'Desigual Retail Fit-Out | SUMMIT Construction' },
    description: { en: 'SUMMIT delivered a fully furnished turnkey Desigual retail fit-out, including imported furniture and cladding, within a seven-week programme.' },
  },
  voda: {
    title: { en: 'Voda Retail Fit-Out | SUMMIT Construction' },
    description: { en: 'SUMMIT completed full finishing and MEP works for the Voda retail project in Alexandria in 2019, covering a 30 m² area in four weeks.' },
  },
}

function localizedValue(value: LocalizedProjectValue | null): Record<Locale, string> | null {
  if (!value) return null
  return typeof value === 'string' ? { en: value, ar: value } : value
}

function recordToPortfolioProject(project: ProjectRecord): PortfolioProject {
  const titleAr = project.title.ar ?? project.title.en
  const publicDescription = project.publicOverview
  const localizedDescription = typeof publicDescription === 'string'
    ? { en: publicDescription, ar: publicDescription }
    : publicDescription
  const localizedSummary = project.shortOverview ?? localizedDescription
  const correctionPending = project.contentStatus !== 'source-supplied' && !localizedDescription
  const pendingDescription = 'Project information is awaiting client correction before publication.'
  const descriptionEn = localizedSummary?.en ?? project.detailsNote?.en ?? pendingDescription
  const gallery = project.images.map((image) => ({
    src: image.src,
    srcSet: image.srcSet,
    alt: { en: image.alt, ar: image.altAr ?? image.alt },
    fit: image.fit,
    position: image.position,
    width: image.width,
    height: image.height,
  }))
  const disputedSpecifications = project.contentStatus === 'awaiting-conflict-resolution'
  const seoOverride = projectSeoOverrides[project.slug]

  return {
    id: project.id,
    slug: project.slug,
    title: { en: project.title.en, ar: titleAr },
    sourceFolder: project.inboxFolder,
    state: project.pendingMedia ? 'pending-media' : correctionPending ? 'awaiting-client-correction' : 'published',
    category: project.category,
    categoryStatus: project.categoryStatus ?? 'confirmed',
    location: localizedValue(project.specifications.location),
    client: localizedValue(project.specifications.client),
    description: localizedDescription ?? null,
    summary: localizedSummary ?? null,
    detailsNote: project.detailsNote ?? null,
    historicalBackground: localizedValue(project.historicalBackground),
    scope: (() => {
      const scope = localizedValue(project.specifications.scope)
      return scope ? { en: [scope.en], ar: [scope.ar] } : { en: [], ar: [] }
    })(),
    duration: disputedSpecifications ? null : localizedValue(project.specifications.projectDuration),
    bua: disputedSpecifications ? null : project.specifications.bua ?? null,
    year: disputedSpecifications ? null : project.specifications.year ?? null,
    cover: gallery[0] ?? null,
    gallery,
    pendingMedia: project.pendingMedia,
    contentStatus: project.contentStatus,
    // Only records with supplied bilingual narrative copy are approved for
    // Arabic project-description metadata.
    hasApprovedArabic: (publicDescription !== null && typeof publicDescription === 'object') || Boolean(project.shortOverview),
    seo: {
      title: {
        en: seoOverride?.title.en ?? `${project.title.en} | SUMMIT Construction`,
        ar: seoOverride?.title.ar ?? `${titleAr} | سوميت للإنشاءات`,
      },
      description: {
        en: seoOverride?.description.en ?? descriptionEn,
        ar: seoOverride?.description.ar ?? localizedSummary?.ar ?? project.detailsNote?.ar ?? descriptionEn,
      },
    },
    approvalNeeds: [
      ...(project.pendingMedia ? ['replacement project photography'] : []),
      'approved Arabic content translation',
      ...project.reviewNotes,
    ],
  }
}

export const portfolioProjects: PortfolioProject[] = projects.map(recordToPortfolioProject)
export const publishedProjects = portfolioProjects

export const portfolioCapacity = 19
export const registeredProjectFolderCount = projects.length
export const remainingProjectIdentities = portfolioCapacity - registeredProjectFolderCount
