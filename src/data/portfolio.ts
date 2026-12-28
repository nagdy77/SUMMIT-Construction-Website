import { projects, type LocalizedProjectValue, type ProjectCategory, type ProjectContentStatus, type ProjectRecord } from './projects'

export type Locale = 'en' | 'ar'
export type { ProjectCategory }

/** Public names of the four disciplines. The keys are internal and stay fixed. */
export const categoryLabels: Record<Locale, Record<ProjectCategory, string>> = {
  en: { 'Heritage Restoration': 'Heritage Restoration', Construction: 'Construction', 'Residential Fit-Out': 'Residential Fit-Out', 'Retail Fit-Out': 'Commercial & Retail Fit-Out' },
  ar: { 'Heritage Restoration': 'ترميم التراث', Construction: 'الإنشاءات', 'Residential Fit-Out': 'التشطيبات السكنية', 'Retail Fit-Out': 'التشطيبات التجارية' },
}
export type ProjectState = 'published' | 'pending-media' | 'awaiting-client-correction'

export type PortfolioImage = {
  src: string
  srcSet?: string
  alt: Record<Locale, string>
  rendering?: boolean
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
  inProgress: boolean
  location: Record<Locale, string> | null
  client: Record<Locale, string> | null
  partner: Record<Locale, string> | null
  description: Record<Locale, string> | null
  summary: Record<Locale, string> | null
  detailsNote: Record<Locale, string> | null
  historicalBackground: Record<Locale, string> | null
  scope: Record<Locale, string[]>
  duration: Record<Locale, string> | null
  bua: Record<Locale, string> | null
  year: string | null
  startYear: string | null
  cover: PortfolioImage | null
  gallery: PortfolioImage[]
  pendingMedia: boolean
  contentStatus: ProjectContentStatus
  mediaOnly: boolean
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
      en: 'SUMMIT and The Stone Shop restored approximately 4,000 m² of Italian Carrara marble at Al-Fusqiya Palace in Shubra.',
      ar: 'رممت سوميت بالتعاون مع The Stone Shop نحو 4,000 م² من رخام كرارا الإيطالي في قصر الفسقية بقصر محمد علي في شبرا.',
    },
  },
  'beit-al-razzaz': {
    title: {
      en: 'Beit Al-Razzaz Heritage Restoration | SUMMIT Construction',
      ar: 'ترميم بيت الرزاز | سوميت للإنشاءات',
    },
    description: {
      en: 'Explore SUMMIT’s three-phase structural restoration, architectural rehabilitation and conservation work at Beit Al-Razzaz in Darb Al-Ahmar, Cairo.',
      ar: 'تعرف على أعمال سوميت لترميم بيت الرزاز وتأهيله معماريًا وصونه عبر ثلاث مراحل متتالية في الدرب الأحمر بالقاهرة.',
    },
  },
  'safi-al-din-gowhar': {
    title: {
      en: 'Safi Al-Din Jawhar Dewatering | SUMMIT Construction',
      ar: 'نظام خفض المياه بقبة صفي الدين جوهر | سوميت',
    },
    description: {
      en: 'Explore SUMMIT’s specialist dewatering system for the historic Safi Al-Din Jawhar dome off Al-Saliba Street in Cairo.',
      ar: 'تعرف على تنفيذ سوميت لنظام خفض منسوب المياه بقبة صفي الدين جوهر التاريخية بالقرب من شارع الصليبة بالقاهرة.',
    },
  },
  'st-andrews-church': {
    title: {
      en: 'St. Andrew’s Church Structural Restoration | SUMMIT',
      ar: 'الترميم الإنشائي لكنيسة سانت أندروز | سوميت',
    },
    description: {
      en: 'SUMMIT carried out structural restoration and reinforcement works for the floor of the main prayer hall at St. Andrew’s Church in Cairo.',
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
      en: 'SUMMIT completed the full interior finishing of one Stream Live 3 building in Cairo Festival City for GAMA Construction.',
      ar: 'نفذت سوميت أعمال التشطيبات الداخلية الكاملة لمبنى واحد في مشروع ستريم لايف 3 بكايرو فيستيفال سيتي لصالح جاما للإنشاءات.',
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
  'down-town-1': {
    title: {
      en: 'Downtown 1 Mall Suspended Ceilings | SUMMIT Construction',
      ar: 'الأسقف المعلقة في داون تاون 1 مول | سوميت للإنشاءات',
    },
    description: {
      en: 'SUMMIT completed the suspended ceiling works at Downtown 1 Mall in the New Administrative Capital’s commercial district for El Mohandes Construction.',
      ar: 'أنجزت سوميت أعمال الأسقف المعلقة في داون تاون 1 مول بالحي التجاري في العاصمة الإدارية الجديدة لصالح المهندس للإنشاءات.',
    },
  },
  'soma-bay': {
    title: {
      en: 'Soma Bay Concrete, Building & Finishing Works | SUMMIT',
      ar: 'أعمال الخرسانة والبناء والدهانات في سوما باي | سوميت',
    },
    description: {
      en: 'SUMMIT was selected to execute concrete, building, plastering and painting works at Soma Bay on the Red Sea for CSCEC International.',
      ar: 'وقع الاختيار على سوميت لتنفيذ الأعمال الخرسانية وأعمال البناء والمحارة والدهانات في سوما باي على البحر الأحمر لصالح CSCEC الدولية.',
    },
  },
  'la-vista-villa': {
    title: {
      en: 'La Vista Villa Residential Fit-Out | SUMMIT Construction',
      ar: 'فيلا لا فيستا | التشطيبات السكنية | سوميت',
    },
    description: {
      en: 'SUMMIT was selected to oversee the finishing and architectural repurposing of a premium villa at La Vista, in collaboration with Rasha Mahmoud.',
      ar: 'وقع الاختيار على سوميت للإشراف على التشطيب وإعادة التوظيف المعماري لفيلا فاخرة في لا فيستا، بالتعاون مع رشا محمود.',
    },
  },
  'modern-business-innovator': {
    title: {
      en: 'Modern Business Innovator | SUMMIT Construction',
      ar: 'مودرن بيزنس إنوفيتور | سوميت للإنشاءات',
    },
    description: {
      en: 'Explore the 350 m² Modern Business Innovator project in SUMMIT Construction’s portfolio, with an execution duration of six weeks.',
      ar: 'تعرّف على مشروع مودرن بيزنس إنوفيتور بمساحة 350 مترًا مربعًا ضمن محفظة مشروعات سوميت للإنشاءات، ومدة تنفيذ 6 أسابيع.',
    },
  },
  marvel: {
    title: {
      en: 'Marvel Residential Fit-Out | SUMMIT Construction',
      ar: 'تشطيبات سكنية في كمبوند مارفل | سوميت',
    },
    description: {
      en: 'Explore SUMMIT’s design and turnkey interior finishing work for a residential fit-out project at Marvel Compound in New Cairo.',
      ar: 'تعرف على أعمال سوميت في تصميم وتنفيذ التشطيبات الداخلية بنظام تسليم المفتاح لمشروع سكني في كمبوند مارفل بالتجمع الخامس.',
    },
  },
  bcbg: {
    title: { en: 'BCBG Retail Fit-Out | SUMMIT Construction', ar: 'تشطيبات متجر بي سي بي جي | سوميت للإنشاءات' },
    description: { en: 'SUMMIT delivered full finishing and MEP works for the BCBG retail project at Mall of Arabia for Fashion International Group.', ar: 'نفذت سوميت التشطيبات الكاملة والأعمال الكهروميكانيكية لمتجر بي سي بي جي في مول العرب لصالح Fashion International Group.' },
  },
  bsb: {
    title: { en: 'BSB Store Fit-Out, City Stars | SUMMIT Construction', ar: 'تجهيز متجر بي إس بي في سيتي ستارز | سوميت' },
    description: { en: 'SUMMIT delivered the 140 m² BSB store at City Stars, Cairo, including full finishing, MEP works and furniture, in seven weeks.', ar: 'نفذت سوميت تجهيز متجر بي إس بي في سيتي ستارز بالقاهرة بمساحة 140 م²، شاملًا الأعمال الكهروميكانيكية والأثاث، خلال سبعة أسابيع.' },
  },
  'marina-rinaldi': {
    title: { en: 'Marina Rinaldi Store Fit-Out | SUMMIT Construction', ar: 'تشطيبات متجر مارينا رينالدي | سوميت للإنشاءات' },
    description: { en: 'SUMMIT delivered full finishing, MEP works and imported Italian furniture for the Marina Rinaldi store at City Stars, Cairo.', ar: 'نفذت سوميت التشطيبات الكاملة والأعمال الكهروميكانيكية وتركيب الأثاث الإيطالي لمتجر مارينا رينالدي في سيتي ستارز بالقاهرة.' },
  },
  'sky-offices': {
    title: { en: 'Sky Offices Fit-Out, Park Street | SUMMIT Construction', ar: 'تجهيز سكاي أوفيسز في بارك ستريت | سوميت' },
    description: { en: 'SUMMIT completed the 230 m² Sky Offices fit-out at Park Street in 2024: full finishing, MEP works and furniture in eight weeks.', ar: 'أنجزت سوميت تجهيز سكاي أوفيسز في بارك ستريت عام 2024 بمساحة 230 م²، شاملًا التشطيبات والأعمال الكهروميكانيكية والأثاث.' },
  },
  desigual: {
    title: { en: 'Desigual Retail Fit-Out | SUMMIT Construction', ar: 'تشطيبات متجر ديسيغوال | سوميت للإنشاءات' },
    description: { en: 'SUMMIT delivered a fully furnished turnkey Desigual retail fit-out, including imported furniture and cladding, within a seven-week programme.', ar: 'نفذت سوميت متجر ديسيغوال بنظام تسليم المفتاح، شاملًا الأثاث والتكسيات المستوردة من إسبانيا، خلال سبعة أسابيع.' },
  },
  voda: {
    title: { en: 'Voda Retail Fit-Out | SUMMIT Construction', ar: 'تشطيبات مشروع فودا بالإسكندرية | سوميت' },
    description: { en: 'SUMMIT completed full finishing and MEP works for the Voda retail project in Alexandria in 2019, covering a 30 m² area in four weeks.', ar: 'أنجزت سوميت التشطيبات الكاملة والأعمال الكهروميكانيكية لمشروع فودا في الإسكندرية عام 2019 بمساحة 30 م² خلال أربعة أسابيع.' },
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
  const localizedSummary = project.shortOverview ?? (localizedDescription ? {
    en: localizedDescription.en.split('\n\n')[0],
    ar: localizedDescription.ar.split('\n\n')[0],
  } : null)
  const mediaOnly = Boolean(project.publishWithMediaOnly && (project.images.length || project.pendingMedia))
  const correctionPending = project.contentStatus !== 'source-supplied' && !localizedDescription && !mediaOnly
  const descriptionEn = localizedSummary?.en ?? project.detailsNote?.en ?? `${project.title.en} in the SUMMIT Construction project portfolio.`
  const gallery = project.images.map((image) => ({
    src: image.src,
    srcSet: image.srcSet,
    alt: { en: image.alt, ar: image.altAr ?? image.alt },
    rendering: image.rendering,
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
    state: project.pendingMedia && !mediaOnly ? 'pending-media' : correctionPending ? 'awaiting-client-correction' : 'published',
    category: project.category,
    categoryStatus: project.categoryStatus ?? 'confirmed',
    inProgress: project.inProgress ?? false,
    location: localizedValue(project.specifications.location),
    client: localizedValue(project.specifications.client),
    partner: localizedValue(project.specifications.partner ?? null),
    description: localizedDescription ?? null,
    summary: localizedSummary ?? null,
    detailsNote: project.detailsNote ?? null,
    historicalBackground: localizedValue(project.historicalBackground),
    scope: (() => {
      const scope = localizedValue(project.specifications.scope)
      return scope ? { en: [scope.en], ar: [scope.ar] } : { en: [], ar: [] }
    })(),
    duration: disputedSpecifications ? null : localizedValue(project.specifications.projectDuration),
    bua: disputedSpecifications ? null : localizedValue(project.specifications.bua ?? null),
    year: disputedSpecifications ? null : project.specifications.year ?? null,
    startYear: disputedSpecifications ? null : project.specifications.startYear ?? null,
    cover: gallery[0] ?? null,
    gallery,
    pendingMedia: project.pendingMedia,
    contentStatus: project.contentStatus,
    mediaOnly,
    // Only records with supplied bilingual narrative copy are approved for
    // Arabic project-description metadata.
    hasApprovedArabic: mediaOnly || (publicDescription !== null && typeof publicDescription === 'object') || Boolean(project.shortOverview),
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

export const portfolioCapacity = 22
export const registeredProjectFolderCount = projects.length
export const remainingProjectIdentities = portfolioCapacity - registeredProjectFolderCount
