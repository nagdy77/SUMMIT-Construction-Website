import { projectMedia } from './project-media.generated'

export type ProjectImage = {
  src: string
  srcSet?: string
  alt: string
  altAr?: string
  /** A design visualisation rather than a photograph; labelled as such in galleries. */
  rendering?: boolean
  label: string
  fit?: 'cover' | 'contain'
  position?: string
  width?: number
  height?: number
}

export type ProjectCategory = 'Heritage Restoration' | 'Construction' | 'Residential Fit-Out' | 'Retail Fit-Out'
export type ProjectContentStatus = 'source-supplied' | 'source-contains-speculative-language' | 'awaiting-client-correction' | 'awaiting-conflict-resolution' | 'awaiting-project-details'
export type ProjectCategoryStatus = 'confirmed' | 'tentative'
export type LocalizedProjectCopy = { en: string; ar: string }
export type LocalizedProjectValue = string | LocalizedProjectCopy

export type ProjectSpecifications = {
  client: LocalizedProjectValue | null
  partner?: LocalizedProjectValue | null
  scope: LocalizedProjectValue | null
  location: LocalizedProjectValue | null
  projectDuration: LocalizedProjectValue | null
  bua?: LocalizedProjectValue | null
  /** A year or a range such as 2020–2021. */
  year?: string | null
  /** Used instead of `year` when only the starting year is known, as for work still in progress. */
  startYear?: string | null
}

export type ProjectRecord = {
  id: string
  slug: string
  title: { en: string; ar: string | null }
  category: ProjectCategory
  categoryStatus?: ProjectCategoryStatus
  /** Still being built. Projects without this are completed. */
  inProgress?: boolean
  inboxFolder: string
  historicalBackground: LocalizedProjectValue | null
  sourceOverview: string
  publicOverview: string | LocalizedProjectCopy | null
  shortOverview?: LocalizedProjectCopy | null
  detailsNote?: { en: string; ar: string } | null
  publishWithMediaOnly?: boolean
  specifications: ProjectSpecifications
  contentStatus: ProjectContentStatus
  reviewNotes: readonly string[]
  sourceVariants?: Readonly<Record<string, Readonly<Record<string, string>>>>
  sourceNamingReferences?: readonly string[]
  pendingMedia: boolean
  images: readonly ProjectImage[]
}

export const projects: readonly ProjectRecord[] = [
  {
    id: 'mohamed-ali-palace', slug: 'mohamed-ali-palace', title: { en: 'Mohamed Ali Palace', ar: 'قصر محمد علي' }, category: 'Heritage Restoration',
    inboxFolder: 'project-inbox/heritage-restoration/mohamed-ali-palace/',
    historicalBackground: {
      en: 'Qasr Al-Fusqiya in Shubra is a significant historical landmark built in 1808. It symbolizes the era of Mohamed Ali Pasha and represents a key chapter in modern Egyptian history.',
      ar: 'يُعد قصر الفسقية في شبرا معلمًا تاريخيًا بارزًا شُيّد عام 1808. ويرمز إلى عصر محمد علي باشا، ويمثل فصلًا محوريًا في تاريخ مصر الحديث.',
    },
    sourceOverview: 'Summit Construction, together with its distinguished partner The Stone Shop, was assigned to restore all marble works in Al-Fusqiya Palace in Shubra. The project covered a total area of approximately 4,000 m² of Italian Carrara marble and was delivered on schedule and to the highest standards of quality and craftsmanship.',
    publicOverview: {
      en: 'SUMMIT Construction was assigned by its client, Rowad Modern Engineering, to restore all marble works in Al-Fusqiya Palace in Shubra, working alongside its delivery partner, The Stone Shop. The project covered a total area of approximately 4,000 m² of Italian Carrara marble and was delivered on schedule and to the highest standards of quality and craftsmanship.',
      ar: 'أسندت شركة رواد الهندسة الحديثة، بصفتها العميل، إلى سوميت للإنشاءات ترميم جميع أعمال الرخام في قصر الفسقية بقصر محمد علي في شبرا، بالتعاون مع The Stone Shop شريكًا في التنفيذ. وشمل المشروع مساحة إجمالية تُقدّر بنحو 4,000 م² من رخام كرارا الإيطالي، وقد جرى تسليمه وفق البرنامج الزمني المحدد وبأعلى معايير الجودة والحرفية.',
    },
    shortOverview: {
      en: 'Restoration of all marble works at Al-Fusqiya Palace in Shubra El-Kheima: about 4,000 m² of Italian Carrara marble. Carried out with our partner The Stone Shop and delivered on schedule to a high standard of craftsmanship.',
      ar: 'ترميم كامل لأعمال الرخام في قصر الفسقية بشبرا الخيمة، بمساحة نحو 4,000 م² من رخام كرارا الإيطالي. نُفّذ المشروع بالشراكة مع شركة The Stone Shop، وسُلّم في موعده المحدد بأعلى مستوى من الجودة.',
    },
    specifications: {
      client: { en: 'Rowad Modern Engineering', ar: 'رواد الهندسة الحديثة' },
      partner: 'The Stone Shop',
      scope: { en: 'Renovation of all marble works in Al-Fusqiya Palace', ar: 'ترميم جميع أعمال الرخام في قصر الفسقية' },
      location: { en: 'Mohamed Ali Palace, Shubra', ar: 'قصر الفسقية بقصر محمد علي، شبرا' },
      projectDuration: { en: '12 months', ar: '12 شهرًا' },
      bua: '4,000 m²',
      year: '2018',
    },
    contentStatus: 'source-supplied', reviewNotes: [], pendingMedia: false, images: projectMedia['mohamed-ali-palace'],
  },
  {
    id: 'beit-al-razzaz', slug: 'beit-al-razzaz', title: { en: 'Beit Al-Razzaz', ar: 'بيت الرزاز' }, category: 'Heritage Restoration',
    inboxFolder: 'project-inbox/heritage-restoration/beit-al-razzaz/',
    historicalBackground: {
      en: 'Beit Al-Razzaz is a magnificent historic mansion located in the heart of Cairo’s Darb Al-Ahmar district. The complex was built in two historical stages.\n\nMamluk Origins: The eastern part of the complex dates back to the fifteenth century and was built during the reign of the Mamluk Sultan Qaitbay. This section showcases the grandeur and intricate architectural details characteristic of the Mamluk era.\n\nOttoman Expansion: During the eighteenth century, the western part was added by Ahmed Katkhuda Al-Razzaz, a wealthy rice merchant. This expansion connected the two sections, creating a vast and impressive architectural complex.',
      ar: 'بيت الرزاز منزل تاريخي مهيب يقع في قلب حي الدرب الأحمر بالقاهرة، وقد شُيّد المجمع على مرحلتين تاريخيتين.\n\nالأصول المملوكية: يرجع الجزء الشرقي من المجمع إلى القرن الخامس عشر، وقد أُنشئ في عهد السلطان المملوكي قايتباي. ويجسد هذا الجزء عظمة العمارة المملوكية وما تتميز به من تفاصيل معمارية دقيقة.\n\nالتوسعة العثمانية: خلال القرن الثامن عشر أضاف أحمد كتخدا الرزاز، وهو أحد كبار تجار الأرز، الجزء الغربي. وربطت هذه التوسعة بين الجزأين لتنشئ مجمعًا معماريًا واسعًا ومهيبًا.',
    },
    sourceOverview: 'SUMMIT Construction restored Beit Al-Razzaz across four consecutive phases, combining structural restoration, architectural rehabilitation and fine conservation work. The restoration began with the northeastern block of the eastern courtyard, continued to the corridor wing and Qaitbay Hall, progressed to the hall currently housing a workshop dedicated to teaching traditional Arab woodworking, and concluded with the remaining first-floor wings of the courtyard.',
    publicOverview: {
      en: 'SUMMIT Construction restored Beit Al-Razzaz across three consecutive phases, combining structural restoration, architectural rehabilitation and fine conservation work.\n\nThe restoration began with the northeastern block of the eastern courtyard, continued to the corridor wing, Qaitbay Hall and the remaining first-floor wings of the courtyard, and concluded with the hall currently housing a workshop dedicated to teaching traditional Arab woodworking.',
      ar: 'نفذت سوميت للإنشاءات ترميم بيت الرزاز عبر ثلاث مراحل متتالية، جمعت بين الترميم الإنشائي والتأهيل المعماري وأعمال الحفظ الدقيق.\n\nبدأت أعمال الترميم بالكتلة الشمالية الشرقية من الفناء الشرقي، ثم امتدت إلى جناح الممر وقاعة قايتباي والأجنحة المتبقية في الطابق الأول من الفناء، واختُتمت بالقاعة التي تضم حاليًا ورشة مخصصة لتعليم أعمال النجارة العربية التقليدية.',
    },
    specifications: {
      client: { en: 'Ministry of Tourism and Antiquities', ar: 'وزارة السياحة والآثار' },
      scope: { en: 'Restoration and rehabilitation of the house at the northeastern corner', ar: 'ترميم وتأهيل المنزل الواقع بالركن الشمالي الشرقي' },
      location: { en: 'Darb Al-Ahmar, Cairo', ar: 'الدرب الأحمر، القاهرة' },
      projectDuration: { en: '10 months', ar: '10 أشهر' },
      startYear: '2022',
    },
    contentStatus: 'source-supplied', reviewNotes: [], pendingMedia: false, images: projectMedia['beit-al-razzaz'],
  },
  {
    id: 'safi-al-din-gowhar', slug: 'safi-al-din-gowhar', title: { en: 'Safi Al-Din Jawhar', ar: 'صفي الدين جوهر' }, category: 'Heritage Restoration',
    inboxFolder: 'project-inbox/heritage-restoration/safi-al-din-gowhar/',
    historicalBackground: {
      en: 'The monument was established by Safi Al-Din Jawhar Al-Nasiri Al-Maliki, also known as Sidi Muqaddam of the Sultanate Mamluks, in 714 AH / 1314 AD.\n\nThe monument is located on Al-Rukbiyya Street, off Al-Saliba Street, in Cairo’s Al-Khalifa neighbourhood.\n\nIts architectural layout consists of an irregular rectangular space divided into a dirka (entrance hall), followed by the main entrance. The dirka leads to an open courtyard and burial dome, preceded by a prayer area on its southeastern side.',
      ar: 'أنشأ الأثر صفي الدين جوهر الناصري المالكي، المعروف أيضًا بسيدي مقدّم من مماليك السلطنة، سنة 714هـ / 1314م.\n\nيقع الأثر في شارع الركبية المتفرع من شارع الصليبة بحي الخليفة في القاهرة.\n\nيتكون التخطيط المعماري من مساحة مستطيلة غير منتظمة تنقسم إلى دركاة «دهليز مدخل» يتبعها المدخل الرئيسي. وتؤدي الدركاة إلى فناء مكشوف وقبة للدفن، تسبقها من الجهة الجنوبية الشرقية مساحة مخصصة للصلاة.',
    },
    sourceOverview: 'SUMMIT Construction, as a company specializing in heritage restoration and associated engineering works, was assigned to implement a dewatering system for the Safi Al-Din Dome.',
    publicOverview: {
      en: 'SUMMIT Construction, as a company specializing in heritage restoration and associated engineering works, was assigned to implement a dewatering system for the Safi Al-Din Dome.',
      ar: 'أُسند إلى سوميت للإنشاءات، بصفتها شركة متخصصة في ترميم التراث والأعمال الهندسية المرتبطة به، تنفيذ نظام لأعمال خفض منسوب المياه الجوفية لقبة صفي الدين جوهر.',
    },
    specifications: {
      client: { en: 'Megawra – Built Environment Collective (Arch. May al-Ibrashy)', ar: 'مجاورة – جمعية الفكر العمراني (م. مي الإبراشي)' },
      scope: { en: 'Dewatering system', ar: 'أعمال خفض منسوب المياه الجوفية' },
      location: { en: 'Al-Rukbiyya Street, off Al-Saliba Street, Cairo', ar: 'شارع الركبية المتفرع من شارع الصليبة، القاهرة' },
      projectDuration: { en: '5 months', ar: '5 أشهر' },
      year: '2023–2024',
    },
    contentStatus: 'source-supplied', reviewNotes: [], pendingMedia: false, images: projectMedia['safi-al-din-gowhar'],
  },
  {
    id: 'st-andrews-church', slug: 'st-andrews-church', title: { en: 'St. Andrew’s Church', ar: 'كنيسة سانت أندروز' }, category: 'Heritage Restoration',
    inboxFolder: 'project-inbox/heritage-restoration/st-andrews-church/',
    // Sources, read 28 Dec 2026: standrewschurchcairo.com/history (dates), its opening plaque of January 1909, and pcusa.org, 18 Apr 2018 (Church of Scotland).
    historicalBackground: {
      en: 'St. Andrew’s was built in downtown Cairo by the Church of Scotland in the early twentieth century.\n\nThe congregation first met in February 1899, in a classroom on today’s Emad Al-Din Street, and the present church was dedicated on 3 January 1909.\n\nServices continued through both World Wars for English-speaking troops based in Cairo. Today the church is home to an international congregation and several refugee-led ones.',
      ar: 'شيّدت كنيسة اسكتلندا كنيسة سانت أندروز في وسط القاهرة مطلع القرن العشرين.\n\nأقامت الكنيسة صلواتها الأولى في فبراير 1899 داخل فصل دراسي في شارع عماد الدين حاليًا، ثم دُشّن مبناها القائم اليوم في 3 يناير 1909.\n\nواستمرت الصلوات خلال الحربين العالميتين لخدمة العسكريين الناطقين بالإنجليزية في القاهرة. وتضم الكنيسة اليوم جماعة دولية وعدة جماعات يقودها لاجئون.',
    },
    sourceOverview: 'SUMMIT Construction was selected as a specialized heritage restoration contractor to carry out structural restoration and reinforcement works for the floor of the church’s main prayer hall.',
    publicOverview: {
      en: 'SUMMIT Construction was selected as a specialized heritage restoration contractor to carry out structural restoration and reinforcement works for the floor of the church’s main prayer hall.',
      ar: 'اختيرت سوميت للإنشاءات بصفتها مقاولًا متخصصًا في ترميم التراث لتنفيذ أعمال الترميم والتدعيم الإنشائي لأرضية قاعة الصلاة الرئيسية بالكنيسة.',
    },
    specifications: {
      client: { en: 'Megawra – Built Environment Collective (Arch. May al-Ibrashy)', ar: 'مجاورة – جمعية الفكر العمراني (م. مي الإبراشي)' },
      scope: { en: 'Structural restoration and reinforcement of the main hall floor', ar: 'الترميم والتدعيم الإنشائي لأرضية القاعة الرئيسية' },
      location: { en: 'Emad Al-Din Street, Cairo', ar: 'شارع عماد الدين، القاهرة' },
      projectDuration: { en: '3 months', ar: '3 أشهر' },
      year: '2016',
    },
    contentStatus: 'source-supplied', reviewNotes: [], pendingMedia: false, images: projectMedia['st-andrews-church'],
  },
  {
    id: 'new-capital-administrations-district', slug: 'new-capital-administrations-district', title: { en: 'Transportation Ministry', ar: 'وزارة النقل' }, category: 'Construction',
    inboxFolder: 'project-inbox/construction/new-capital-administrations-district/', historicalBackground: null,
    sourceOverview: 'SUMMIT Construction was assigned to execute mechanical marble works for the Ministry of Transportation in collaboration with GAMA Construction within the Ministries District of Egypt’s New Administrative Capital.\n\nThis prestigious project highlights SUMMIT Construction’s expertise in high-quality marble installation, precision craftsmanship and the execution of large-scale architectural works.\n\nThe collaboration with GAMA Construction represents a significant addition to SUMMIT’s portfolio, demonstrating the company’s ability to deliver high-quality results within major, high-profile developments and reinforcing its reputation within the construction industry.',
    publicOverview: {
      en: 'SUMMIT Construction was assigned to execute mechanical marble works for the Ministry of Transportation in collaboration with GAMA Construction within the Ministries District of Egypt’s New Administrative Capital.\n\nThis prestigious project highlights SUMMIT Construction’s expertise in high-quality marble installation, precision craftsmanship and the execution of large-scale architectural works.\n\nThe collaboration with GAMA Construction represents a significant addition to SUMMIT’s portfolio, demonstrating the company’s ability to deliver high-quality results within major, high-profile developments and reinforcing its reputation within the construction industry.',
      ar: 'أُسند إلى سوميت للإنشاءات تنفيذ أعمال تركيب الرخام الميكانيكي لصالح وزارة النقل، بالتعاون مع شركة جاما للإنشاءات، في حي الوزارات بالعاصمة الإدارية الجديدة في مصر.\n\nيبرز هذا المشروع المتميز خبرة سوميت للإنشاءات في تركيب الرخام عالي الجودة، ودقة الحرفية، وتنفيذ الأعمال المعمارية واسعة النطاق.\n\nويمثل التعاون مع جاما للإنشاءات إضافة مهمة إلى سابقة أعمال سوميت، إذ يعكس قدرة الشركة على تقديم نتائج عالية الجودة ضمن المشروعات الكبرى والبارزة، ويعزز مكانتها في قطاع الإنشاءات.',
    },
    specifications: {
      client: { en: 'GAMA Construction', ar: 'جاما للإنشاءات' },
      scope: { en: 'Mechanical marble installation works for the Ministry of Transportation’s elevations and facades', ar: 'أعمال تركيب الرخام الميكانيكي بواجهات وزارة النقل' },
      location: { en: 'Ministries District, New Administrative Capital', ar: 'حي الوزارات، العاصمة الإدارية الجديدة' },
      projectDuration: { en: '10 months', ar: '10 أشهر' },
      year: '2019',
    },
    contentStatus: 'source-supplied', reviewNotes: [], pendingMedia: false, images: projectMedia['new-capital-administrations-district'],
  },
  {
    id: 'stream-3', slug: 'stream-3', title: { en: 'Stream 3', ar: 'ستريم 3' }, category: 'Construction', inboxFolder: 'project-inbox/construction/stream-3/', historicalBackground: null,
    sourceOverview: 'SUMMIT Construction was selected as the specialized contractor responsible for the finishing works of the Stream Live 3 project.\n\nThe company successfully executed the complete interior finishing of one building, delivering the project within the agreed timeline while adhering to the required quality standards.\n\nThe project represents a significant addition to SUMMIT Construction’s portfolio, highlighting its expertise, professional execution and commitment to excellence in architectural finishing works.',
    publicOverview: {
      en: 'SUMMIT Construction was selected as the specialized contractor responsible for the finishing works of the Stream Live 3 project.\n\nThe company successfully executed the complete interior finishing of one building, delivering the project within the agreed timeline while adhering to the required quality standards.\n\nThe project represents a significant addition to SUMMIT Construction’s portfolio, highlighting its expertise, professional execution and commitment to excellence in architectural finishing works.',
      ar: 'اختيرت سوميت للإنشاءات مقاولًا متخصصًا ومسؤولًا عن أعمال التشطيبات في مشروع ستريم لايف 3.\n\nونفذت الشركة أعمال التشطيبات الداخلية الكاملة لمبنى واحد، وسلّمت المشروع ضمن البرنامج الزمني المتفق عليه مع الالتزام بمعايير الجودة المطلوبة.\n\nويمثل المشروع إضافة مهمة إلى سابقة أعمال سوميت للإنشاءات، إذ يبرز خبرتها وكفاءتها في التنفيذ والتزامها بالتميز في أعمال التشطيبات المعمارية.',
    },
    specifications: {
      client: { en: 'GAMA Construction', ar: 'جاما للإنشاءات' },
      scope: { en: 'Complete interior finishing of one building', ar: 'أعمال التشطيبات الداخلية الكاملة لمبنى واحد' },
      location: { en: 'Cairo Festival City', ar: 'كايرو فيستيفال سيتي' },
      projectDuration: { en: '2 years', ar: 'سنتان' },
      year: '2020–2021',
    },
    contentStatus: 'source-supplied', reviewNotes: [], pendingMedia: false, images: projectMedia['stream-3'],
  },
  {
    id: 'oriana-cairo-festival-city', slug: 'oriana-cairo-festival-city', title: { en: 'Oriana Villas', ar: 'فلل أوريانا' }, category: 'Construction', inboxFolder: 'project-inbox/construction/oriana-cairo-festival-city/', historicalBackground: null,
    sourceOverview: 'SUMMIT Construction was entrusted with executing the finishing works for 12 villas at Oriana Villas 3 in Cairo Festival City, delivering exceptional quality within the agreed project schedule.\n\nThe team maintained precision throughout execution, meticulous attention to detail and high standards of craftsmanship, resulting in luxurious and refined residences that met the client’s expectations and agreed timelines.',
    publicOverview: {
      en: 'SUMMIT Construction was entrusted with executing the finishing works for 12 villas at Oriana Villas 3 in Cairo Festival City, delivering exceptional quality within the agreed project schedule.\n\nThe team maintained precision throughout execution, meticulous attention to detail and high standards of craftsmanship, resulting in luxurious and refined residences that met the client’s expectations and agreed timelines.',
      ar: 'أُسند إلى سوميت للإنشاءات تنفيذ أعمال التشطيبات لعدد 12 فيلا في أوريانا فيلاز 3 بكايرو فيستيفال سيتي، مع تقديم مستوى متميز من الجودة ضمن البرنامج الزمني المتفق عليه.\n\nوحافظ فريق العمل على الدقة طوال مراحل التنفيذ، والعناية الدقيقة بالتفاصيل، والالتزام بمعايير رفيعة من الحرفية، ما أسفر عن وحدات سكنية فاخرة وراقية حققت توقعات العميل والتزمت بالمواعيد المتفق عليها.',
    },
    specifications: {
      client: { en: 'GAMA Construction', ar: 'جاما للإنشاءات' },
      scope: { en: 'External finishing for 12 villas: blockwork, plastering, painting and marble', ar: 'التشطيبات الخارجية لعدد 12 فيلا: أعمال المباني والمحارة والدهانات والرخام' },
      location: { en: 'Cairo Festival City', ar: 'كايرو فيستيفال سيتي' },
      projectDuration: { en: '15 months', ar: '15 شهرًا' },
      year: '2020–2021',
    },
    contentStatus: 'source-supplied', reviewNotes: [], pendingMedia: false, images: projectMedia['oriana-cairo-festival-city'],
  },
  {
    id: 'alto', slug: 'alto', title: { en: 'Uptown Cairo – Alto', ar: 'أب تاون كايرو – ألتو' }, category: 'Construction', inboxFolder: 'project-inbox/construction/alto/', historicalBackground: null,
    sourceOverview: 'SUMMIT Construction was entrusted with delivering finishing works for two buildings within the Uptown Cairo development. The company executed its assigned works with a strong commitment to quality, precision and efficiency.',
    publicOverview: {
      en: 'SUMMIT Construction was entrusted with delivering finishing works for two buildings within the Uptown Cairo development. The company executed its assigned works with a strong commitment to quality, precision and efficiency.',
      ar: 'أُسند إلى سوميت للإنشاءات تنفيذ أعمال التشطيبات لمبنيين ضمن مشروع أب تاون كايرو. ونفذت الشركة الأعمال المسندة إليها بالتزام راسخ بالجودة والدقة والكفاءة.',
    },
    specifications: {
      client: { en: 'ACC (Arabian Construction Company)', ar: 'ACC (شركة أرابيان كونستركشن)' },
      scope: { en: 'External finishing, including painting and marble works', ar: 'أعمال التشطيبات الخارجية، بما يشمل الدهانات وأعمال الرخام' },
      location: { en: 'Uptown Cairo', ar: 'أب تاون كايرو' },
      projectDuration: { en: '15 months', ar: '15 شهرًا' },
      year: '2016',
    },
    contentStatus: 'source-supplied', reviewNotes: [], pendingMedia: false, images: projectMedia['alto'],
  },
  {
    id: 'down-town-1', slug: 'down-town-1', title: { en: 'Downtown 1 Mall', ar: 'داون تاون 1 مول' }, category: 'Construction',
    inboxFolder: 'public/assets/projects/portfolio/DownTown 1/', historicalBackground: null,
    sourceOverview: 'SUMMIT Construction has been awarded the suspended ceiling works for the Downtown Mall in the New Administrative Capital’s commercial district, in recognition of its proven expertise in commercial finishing.',
    publicOverview: {
      en: 'SUMMIT Construction completed the suspended ceiling works for Downtown 1 Mall in the commercial district of the New Administrative Capital, which were awarded to it in recognition of its proven expertise in commercial finishing.',
      ar: 'أنجزت سوميت للإنشاءات أعمال الأسقف المعلقة في داون تاون 1 مول بالحي التجاري في العاصمة الإدارية الجديدة، وقد أُسندت إليها تقديرًا لخبرتها المشهود لها في مجال التشطيبات التجارية.',
    },
    specifications: {
      // Arabic company name is a provisional translation pending official confirmation.
      client: { en: 'El Mohandes Construction', ar: 'المهندس للإنشاءات' },
      scope: { en: 'False ceiling', ar: 'الأسقف المعلقة' },
      location: { en: 'Commercial District, New Administrative Capital', ar: 'الحي التجاري، العاصمة الإدارية الجديدة' },
      projectDuration: { en: '10 months', ar: '10 أشهر' },
      year: '2025',
    },
    contentStatus: 'source-supplied', reviewNotes: [], pendingMedia: false, images: projectMedia['down-town-1'],
  },
  {
    id: 'soma-bay', slug: 'soma-bay', title: { en: 'Soma Bay', ar: 'سوما باي' }, category: 'Construction', inProgress: true,
    inboxFolder: 'public/assets/projects/portfolio/Somabay/Somabay/', historicalBackground: null,
    sourceOverview: 'SUMMIT Construction has been selected to execute a comprehensive scope of works, encompassing concrete works, building construction, plastering, and painting.',
    publicOverview: {
      en: 'SUMMIT Construction was selected to execute a comprehensive scope of works, encompassing concrete works, building construction, plastering and painting.\n\nThe works are currently in progress.',
      ar: 'وقع الاختيار على سوميت للإنشاءات لتنفيذ نطاق متكامل من الأعمال، يشمل الأعمال الخرسانية وأعمال البناء والمحارة والدهانات.\n\nوالأعمال قيد التنفيذ حاليًا.',
    },
    specifications: {
      // Arabic company name is a provisional translation pending official confirmation.
      client: { en: 'CSCEC International', ar: 'CSCEC الدولية' },
      scope: { en: 'Concrete works, building works, plastering and painting', ar: 'الأعمال الخرسانية وأعمال البناء والمحارة والدهانات' },
      location: { en: 'Soma Bay – Red Sea', ar: 'سوما باي – البحر الأحمر' },
      projectDuration: { en: '12 months', ar: '12 شهرًا' },
      startYear: '2026',
    },
    contentStatus: 'source-supplied', reviewNotes: [], pendingMedia: false, images: projectMedia['soma-bay'],
  },
  {
    id: 'modern-business-innovator', slug: 'modern-business-innovator', title: { en: 'Modern Business Innovator', ar: 'مودرن بيزنس إنوفيتور' }, category: 'Retail Fit-Out',
    inboxFolder: 'public/assets/projects/portfolio/Modern Business Innovator/', historicalBackground: null,
    sourceOverview: '', publicOverview: {
      en: 'SUMMIT Construction carried out the interior fit-out of the Modern Business Innovator offices.\n\nThe 350 m² project was completed in six weeks.',
      ar: 'نفذت سوميت للإنشاءات أعمال التشطيبات الداخلية لمقر مودرن بيزنس إنوفيتور.\n\nوأُنجز المشروع، بمساحة 350 م²، خلال ستة أسابيع.',
    },
    specifications: {
      client: { en: 'Binladin Group', ar: 'مجموعة بن لادن' },
      scope: { en: 'Interior fit-out', ar: 'التشطيبات الداخلية' },
      // From SUMMIT's own photo of the building (IMG_2874): the office is above Abdo Kofta's Nasr City branch, Hafez Ramadan Street.
      location: { en: 'Nasr City, Cairo', ar: 'مدينة نصر، القاهرة' },
      projectDuration: { en: '6 weeks', ar: '6 أسابيع' },
      bua: { en: '350 m²', ar: '350 م²' },
      year: '2026',
    },
    contentStatus: 'awaiting-project-details',
    reviewNotes: ['Description and scope require client confirmation.'],
    sourceNamingReferences: [
      'cover.jpeg',
      'IMG_2881.JPG.jpeg',
      'IMG_7185.JPG.jpeg',
      'IMG_3672.JPG.jpeg',
      'IMG_3662.JPG.jpeg',
      'IMG_3663.JPG.jpeg',
      'IMG_3667.JPG.jpeg',
      'IMG_6500.JPG.jpeg',
      'IMG_6499.JPG.jpeg',
      'IMG_3660.JPG.jpeg',
    ],
    pendingMedia: false,
    images: projectMedia['modern-business-innovator'],
  },
  {
    id: 'la-vista-villa', slug: 'la-vista-villa', title: { en: 'La Vista Villa', ar: 'فيلا لا فيستا' }, category: 'Residential Fit-Out',
    inboxFolder: 'public/assets/projects/portfolio/La Vista Villa/', historicalBackground: null,
    sourceOverview: 'SUMMIT Construction was selected to oversee the finishing and architectural repurposing of a premium villa at La Vista.\n\nIn collaboration with Rasha Mahmoud—a designer from one of the top interior design firms—the project involved transforming the villa into a premier modern residence. We utilized the finest materials available, ensuring a contemporary aesthetic that aligns with modern trends.\n\nWe take great pride in this successful partnership.',
    publicOverview: {
      en: 'SUMMIT Construction was selected to oversee the finishing and architectural repurposing of a premium villa at La Vista.\n\nIn collaboration with Rasha Mahmoud—a designer from one of the leading interior design firms—the project transformed the villa into a premier modern residence. We used the finest materials available, ensuring a contemporary aesthetic in step with modern trends.\n\nWe take great pride in this successful partnership.',
      ar: 'وقع الاختيار على سوميت للإنشاءات للإشراف على أعمال التشطيب وإعادة التوظيف المعماري لفيلا فاخرة في لا فيستا.\n\nوبالتعاون مع رشا محمود من إحدى كبرى شركات التصميم الداخلي، تحولت الفيلا من خلال هذا المشروع إلى مسكن عصري راقٍ. واستخدمنا أجود الخامات المتاحة، بما يضمن طابعًا معاصرًا يواكب أحدث الاتجاهات.\n\nونعتز كثيرًا بهذه الشراكة الناجحة.',
    },
    specifications: {
      client: { en: 'Private Owner', ar: 'مالك خاص' },
      scope: { en: 'Full finishing', ar: 'تشطيب كامل' },
      location: { en: 'La Vista', ar: 'لا فيستا' },
      projectDuration: { en: '10 months', ar: '10 أشهر' },
      year: '2026',
    },
    contentStatus: 'source-supplied', reviewNotes: [], pendingMedia: false, images: projectMedia['la-vista-villa'],
  },
  {
    id: 'lakeview-residence', slug: 'lakeview-residence', title: { en: 'Lakeview Residence', ar: 'ليك فيو ريزيدنس' }, category: 'Residential Fit-Out', inboxFolder: 'project-inbox/residential-fit-out/lakeview-residence/', historicalBackground: null,
    sourceOverview: 'SUMMIT Construction was entrusted with the finishing works of a distinctive residential fit-out project at Lakeview Residence, characterized by understated luxury and refined simplicity.\n\nThe project reflects SUMMIT Construction’s commitment to high-quality interior finishes, meticulous attention to detail and premium craftsmanship, creating an elegant residential environment.',
    publicOverview: {
      en: 'SUMMIT Construction was entrusted with the finishing works of a distinctive residential fit-out project at Lakeview Residence, characterized by understated luxury and refined simplicity.\n\nThe project reflects SUMMIT Construction’s commitment to high-quality interior finishes, meticulous attention to detail and premium craftsmanship, creating an elegant residential environment.',
      ar: 'أُسند إلى سوميت للإنشاءات تنفيذ أعمال التشطيبات لمشروع سكني متميز في ليك فيو ريزيدنس، يتسم بالفخامة الهادئة والبساطة الراقية.\n\nويعكس المشروع التزام سوميت للإنشاءات بجودة التشطيبات الداخلية، والعناية الدقيقة بالتفاصيل، والحرفية الرفيعة، بما أسهم في إنشاء بيئة سكنية أنيقة.',
    },
    specifications: {
      client: { en: 'Private Owner', ar: 'مالك خاص' },
      scope: { en: 'Turnkey finishing', ar: 'أعمال التشطيبات بنظام تسليم المفتاح' },
      location: { en: 'Fifth Settlement, New Cairo', ar: 'التجمع الخامس، القاهرة الجديدة' },
      projectDuration: { en: '6 months', ar: '6 أشهر' },
      year: '2021',
    },
    contentStatus: 'source-supplied', reviewNotes: [], pendingMedia: false, images: projectMedia['lakeview-residence'],
  },
  {
    id: 'marvel', slug: 'marvel', title: { en: 'Marvel', ar: 'مارفل' }, category: 'Residential Fit-Out', inboxFolder: 'project-inbox/residential-fit-out/marvel/', historicalBackground: null,
    sourceOverview: 'SUMMIT Construction was commissioned to design and execute the interior finishing works of a distinctive residential fit-out project at Marvel Compound, characterized by exceptional character and understated elegance.\n\nThe project embodies a balance of sophistication and simplicity, incorporating luxurious design elements tailored to contemporary living.\n\nSUMMIT Construction handled both design and execution, optimizing the available space to meet the client’s functional needs while creating an elegant design reflecting the client’s personal taste and contemporary design trends.\n\nThrough meticulous attention to the finest details, harmonious design coordination and high-quality execution, the company delivered a refined living environment aligned with the client’s vision of modern luxury.',
    publicOverview: {
      en: 'SUMMIT Construction was commissioned to design and execute the interior finishing works of a residential fit-out project at Marvel Compound, characterized by understated elegance.\n\nThe project balances sophistication and simplicity, with luxurious elements tailored to contemporary living.\n\nHandling both design and execution, the company made the most of the available space to meet the client’s needs and delivered a refined living environment aligned with the client’s vision of modern luxury.',
      ar: 'كُلّفت سوميت للإنشاءات بتصميم وتنفيذ أعمال التشطيبات الداخلية لمشروع سكني في كمبوند مارفل، يتسم بأناقة هادئة.\n\nيجمع المشروع بين الرقي والبساطة، ويضم عناصر فاخرة ملائمة لأسلوب الحياة المعاصر.\n\nوتولت الشركة أعمال التصميم والتنفيذ معًا، فاستغلت المساحات المتاحة بكفاءة لتلبية احتياجات العميل، وقدمت بيئة سكنية راقية تتوافق مع رؤية العميل للفخامة الحديثة.',
    },
    specifications: {
      client: { en: 'Private Owner', ar: 'مالك خاص' },
      scope: { en: 'Turnkey finishing, including design and execution', ar: 'أعمال التشطيبات بنظام تسليم المفتاح، بما يشمل التصميم والتنفيذ' },
      location: { en: 'Fifth Settlement, New Cairo', ar: 'التجمع الخامس، القاهرة الجديدة' },
      projectDuration: { en: '5 months', ar: '5 أشهر' },
      year: '2021',
    },
    contentStatus: 'source-supplied', reviewNotes: [], pendingMedia: false, images: projectMedia['marvel'],
  },
  {
    id: 'bsb', slug: 'bsb', title: { en: 'BSB', ar: 'بي إس بي' }, category: 'Retail Fit-Out', inboxFolder: 'project-inbox/retail-fit-out/bsb/', historicalBackground: null,
    sourceOverview: "Summit Construction was commissioned by the client to execute the finishing works for an exceptional and elegantly understated fit-out project at the Marvel Compound. This apartment project embodies a blend of sophistication and simplicity, showcasing luxurious design elements tailored to modern living. Summit Construction's expertise ensured meticulous attention to detail, seamless coordination with designers, and the delivery of a high-quality, refined living space that aligns with the client's vision of contemporary luxury.",
    publicOverview: {
      en: 'SUMMIT Construction delivered the fit-out of the BSB store at City Stars, Cairo.\n\nThe 140 m² project covered full finishing, MEP works and furniture, and was completed in seven weeks in 2020.',
      ar: 'نفذت سوميت للإنشاءات تجهيز متجر بي إس بي في سيتي ستارز بالقاهرة.\n\nوشمل المشروع، بمساحة 140 م²، التشطيبات الكاملة والأعمال الكهروميكانيكية والأثاث، وأُنجز خلال سبعة أسابيع في عام 2020.',
    },
    specifications: {
      client: { en: 'Fashion International Group', ar: 'Fashion International Group' },
      bua: { en: '140 m²', ar: '140 م²' },
      location: { en: 'City Stars, Cairo', ar: 'سيتي ستارز، القاهرة' },
      scope: { en: 'Full finishing, MEP works and furniture', ar: 'التشطيبات الكاملة والأعمال الكهروميكانيكية والأثاث' },
      projectDuration: { en: '7 weeks', ar: '7 أسابيع' },
      year: '2020',
    },
    contentStatus: 'source-supplied', reviewNotes: ["The supplied BSB overview incorrectly refers to the Marvel Compound residential project. Preserve the original wording as reference, but do not publish it as BSB's verified description."], pendingMedia: false, images: projectMedia['bsb'],
  },
  {
    id: 'desigual', slug: 'desigual', title: { en: 'Desigual', ar: 'ديسيغوال' }, category: 'Retail Fit-Out', inboxFolder: 'project-inbox/retail-fit-out/desigual/', historicalBackground: null,
    sourceOverview: "For the Desigual project, we delivered a fully furnished and turnkey solution within a tight 7-week schedule. All furniture and cladding components were imported directly from Spain, reflecting a unique and authentic design vision. Summit Construction's professional team expertly managed the careful installation, ensuring precision and high-quality finishes throughout. Committed to excellence, we successfully closed the project on time, meeting the highest quality standards and fully satisfying Fashion International Group's requirements.",
    publicOverview: {
      en: 'SUMMIT Construction delivered a fully furnished, turnkey store for Desigual within a seven-week schedule.\n\nAll furniture and cladding components were imported directly from Spain, and our team managed their installation to a high standard of finish. The project was completed on time and met the requirements of Fashion International Group.',
      ar: 'نفذت سوميت للإنشاءات متجر ديسيغوال مجهزًا بالكامل وبنظام تسليم المفتاح ضمن برنامج زمني مدته سبعة أسابيع.\n\nاستُوردت جميع قطع الأثاث ومكونات التكسية مباشرة من إسبانيا، وتولى فريقنا تركيبها بمستوى عالٍ من الجودة. وأُنجز المشروع في موعده ووفق متطلبات Fashion International Group.',
    },
    specifications: {
      client: { en: 'Fashion International Group', ar: 'Fashion International Group' },
      bua: { en: '140 m²', ar: '140 م²' },
      location: { en: 'Cairo Festival City Mall', ar: 'كايرو فيستيفال سيتي مول' },
      scope: { en: 'Full finishing, MEP works and furniture', ar: 'التشطيبات الكاملة والأعمال الكهروميكانيكية والأثاث' },
      projectDuration: { en: '7 weeks', ar: '7 أسابيع' },
      year: '2019',
    },
    contentStatus: 'source-supplied', reviewNotes: [], pendingMedia: false, images: projectMedia['desigual'],
  },
  {
    id: 'marina-rinaldi', slug: 'marina-rinaldi', title: { en: 'Marina Rinaldi', ar: 'مارينا رينالدي' }, category: 'Retail Fit-Out', inboxFolder: 'project-inbox/retail-fit-out/marina-rinaldi/', historicalBackground: null,
    sourceOverview: "Summit Construction was entrusted with the execution of the Marina project in 2021, located in City Stars with a built-up area of 180m². The scope of work encompassed full finishing—including fit-out and MEP services—and the precise installation of high-end furniture imported directly from Italy. Despite the tight schedule, the project was completed within an ambitious 8-week timeframe. This collaboration with Fashion International Group reflects Summit Construction's dedication to quality, attention to detail, and ability to deliver sophisticated results on time in premier commercial destinations.",
    publicOverview: {
      en: 'SUMMIT Construction delivered the Marina Rinaldi store at City Stars, Cairo, for Fashion International Group.\n\nThe scope covered full finishing, MEP works and the installation of high-end furniture imported directly from Italy. The 180 m² store was completed in eight weeks in 2019.',
      ar: 'نفذت سوميت للإنشاءات متجر مارينا رينالدي في سيتي ستارز بالقاهرة لصالح Fashion International Group.\n\nوشمل نطاق العمل التشطيبات الكاملة والأعمال الكهروميكانيكية وتركيب أثاث راقٍ مستورد مباشرة من إيطاليا. وأُنجز المتجر، بمساحة 180 م²، خلال ثمانية أسابيع في عام 2019.',
    },
    // 2019, 180 m² and 8 weeks: confirmed by SUMMIT in December 2026 (corporate portfolio).
    specifications: {
      client: { en: 'Fashion International Group', ar: 'Fashion International Group' },
      bua: { en: '180 m²', ar: '180 م²' },
      location: { en: 'City Stars, Cairo', ar: 'سيتي ستارز، القاهرة' },
      scope: { en: 'Full finishing, MEP works and furniture', ar: 'التشطيبات الكاملة والأعمال الكهروميكانيكية والأثاث' },
      projectDuration: { en: '8 weeks', ar: '8 أسابيع' },
      year: '2019',
    },
    contentStatus: 'source-supplied', reviewNotes: [], pendingMedia: false, images: projectMedia['marina-rinaldi'],
  },
  {
    id: 'sky-offices', slug: 'sky-offices', title: { en: 'Sky Offices', ar: 'سكاي أوفيسز' }, category: 'Retail Fit-Out', inboxFolder: 'project-inbox/retail-fit-out/sky-offices/', historicalBackground: null,
    sourceOverview: 'Summit Construction proudly executed the Square Offices project in 2024 at Park Street, covering a built-up area of 230 m². Our experienced and dedicated team managed the full finishing, MEP works, and careful installation of furniture, all within an efficient 8-week timeline. This project exemplifies our commitment to delivering exceptional quality, precision, and timely completion, regardless of project complexity. We greatly appreciate the opportunity to collaborate with Sky Bond and value the trust they placed in our capabilities, reinforcing our dedication to building strong, lasting client relationships.',
    publicOverview: {
      en: 'SUMMIT Construction delivered the fit-out of Sky Offices at Park Street in 2024.\n\nOur team managed the full finishing, MEP works and furniture installation across 230 m² within eight weeks, in collaboration with Sky Bond.',
      ar: 'نفذت سوميت للإنشاءات تجهيز سكاي أوفيسز في بارك ستريت عام 2024.\n\nوتولى فريقنا التشطيبات الكاملة والأعمال الكهروميكانيكية وتركيب الأثاث على مساحة 230 م² خلال ثمانية أسابيع، بالتعاون مع Sky Bond.',
    },
    specifications: {
      client: { en: 'Sky Bond', ar: 'Sky Bond' },
      bua: { en: '230 m²', ar: '230 م²' },
      location: { en: 'Park Street', ar: 'بارك ستريت' },
      scope: { en: 'Full finishing, MEP works and furniture', ar: 'التشطيبات الكاملة والأعمال الكهروميكانيكية والأثاث' },
      projectDuration: { en: '8 weeks', ar: '8 أسابيع' },
      year: '2024',
    },
    sourceNamingReferences: ['SKY OFFICES', 'Square Offices', 'Sky Bond'],
    contentStatus: 'source-supplied', reviewNotes: [], pendingMedia: false, images: projectMedia['sky-offices'],
  },
  {
    id: 'bcbg', slug: 'bcbg', title: { en: 'BCBG', ar: 'بي سي بي جي' }, category: 'Retail Fit-Out', inboxFolder: 'project-inbox/retail-fit-out/bcbg/', historicalBackground: null,
    sourceOverview: 'SUMMIT CONSTRUCTION was entrusted with the execution of the BCBG project in collaboration with Fashion International Group. This unique project represents an excellent addition to our portfolio, showcasing our commitment to quality and precision in delivering specialized construction solutions.',
    publicOverview: {
      en: 'SUMMIT Construction was entrusted with the execution of the BCBG store at Mall of Arabia for Fashion International Group.\n\nThe 160 m² project covered full finishing and MEP works and was completed in nine weeks.',
      ar: 'أُسند إلى سوميت للإنشاءات تنفيذ متجر بي سي بي جي في مول العرب لصالح Fashion International Group.\n\nوشمل المشروع، بمساحة 160 م²، أعمال التشطيبات الكاملة والأعمال الكهروميكانيكية، وأُنجز خلال تسعة أسابيع.',
    },
    specifications: {
      client: { en: 'Fashion International Group', ar: 'Fashion International Group' },
      bua: { en: '160 m²', ar: '160 م²' },
      location: { en: 'Mall of Arabia', ar: 'مول العرب' },
      scope: { en: 'Full finishing and MEP works', ar: 'التشطيبات الكاملة والأعمال الكهروميكانيكية' },
      projectDuration: { en: '9 weeks', ar: '9 أسابيع' },
      year: '2022',
    },
    contentStatus: 'source-supplied', reviewNotes: [], pendingMedia: false, images: projectMedia['bcbg'],
  },
  {
    id: 'voda', slug: 'voda', title: { en: 'Voda', ar: 'فودا' }, category: 'Retail Fit-Out', inboxFolder: 'project-inbox/retail-fit-out/voda/', historicalBackground: null,
    sourceOverview: 'Summit Construction successfully completed the Voda project in 2019, located in Alexandria with a built-up area of 30 m². Our skilled team executed full finishing and MEP works with meticulous attention to detail, delivering high-quality results within a tight 4-week schedule. We take great pride in working with Niles Projects and appreciate the trust they placed in our expertise. This project highlights our commitment to precision, efficiency, and maintaining strong client partnerships regardless of project scale.',
    publicOverview: {
      en: 'SUMMIT Construction completed the Voda project in Alexandria in 2019 for Niles Projects.\n\nOur team executed full finishing and MEP works across 30 m² within a tight four-week schedule.',
      ar: 'أنجزت سوميت للإنشاءات مشروع فودا في الإسكندرية عام 2019 لصالح Niles Projects.\n\nونفذ فريقنا التشطيبات الكاملة والأعمال الكهروميكانيكية على مساحة 30 م² ضمن برنامج زمني مدته أربعة أسابيع.',
    },
    specifications: {
      client: { en: 'Niles Projects', ar: 'Niles Projects' },
      bua: { en: '30 m²', ar: '30 م²' },
      location: { en: 'Alexandria', ar: 'الإسكندرية' },
      scope: { en: 'Full finishing and MEP works', ar: 'التشطيبات الكاملة والأعمال الكهروميكانيكية' },
      projectDuration: { en: '4 weeks', ar: '4 أسابيع' },
      year: '2019',
    },
    contentStatus: 'source-supplied', reviewNotes: [], pendingMedia: false, images: projectMedia['voda'],
  },
]

export const hasProjectMedia = projects.some((project) => !project.pendingMedia && project.images.length > 0)
