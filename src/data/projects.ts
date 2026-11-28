import { projectMedia } from './project-media.generated'

export type ProjectImage = {
  src: string
  srcSet?: string
  alt: string
  altAr?: string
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
  scope: LocalizedProjectValue | null
  location: LocalizedProjectValue | null
  projectDuration: LocalizedProjectValue | null
  bua?: string | null
  year?: string | null
}

export type ProjectRecord = {
  id: string
  slug: string
  title: { en: string; ar: string | null }
  category: ProjectCategory
  categoryStatus?: ProjectCategoryStatus
  inboxFolder: string
  historicalBackground: LocalizedProjectValue | null
  sourceOverview: string
  publicOverview: string | LocalizedProjectCopy | null
  shortOverview?: LocalizedProjectCopy | null
  detailsNote?: { en: string; ar: string } | null
  specifications: ProjectSpecifications
  contentStatus: ProjectContentStatus
  reviewNotes: readonly string[]
  sourceVariants?: Readonly<Record<string, Readonly<Record<string, string>>>>
  sourceNamingReferences?: readonly string[]
  pendingMedia: boolean
  images: readonly ProjectImage[]
}

const pendingProjectDetails = {
  en: 'Detailed project information, including scope of work, project phases, location, and duration, will be added once confirmed.',
  ar: 'سيتم إضافة تفاصيل المشروع، بما في ذلك نطاق الأعمال ومراحل التنفيذ والموقع ومدة المشروع، فور تأكيد المعلومات.',
} as const

export const projects: readonly ProjectRecord[] = [
  {
    id: 'mohamed-ali-palace', slug: 'mohamed-ali-palace', title: { en: 'Mohamed Ali Palace', ar: 'قصر محمد علي' }, category: 'Heritage Restoration',
    inboxFolder: 'project-inbox/heritage-restoration/mohamed-ali-palace/',
    historicalBackground: {
      en: 'Qasr Al-Fasqiya in Shubra was built in 1808. The palace is an important landmark of the Muhammad Ali Pasha era and represents a significant chapter in Egypt’s modern history.',
      ar: 'شُيّد قصر الفسقية في شبرا عام 1808، ويُعد معلمًا مهمًا من عصر محمد علي باشا وفصلًا بارزًا من تاريخ مصر الحديث.',
    },
    sourceOverview: 'Summit Construction company, along with its distinguished partner The Stone shop company was assigned to restore all the marble works in Al-Fasqiya Palace in Shubra Al-Khaimah with total area about 4000 M2 of Italian Carrara. The project was delivered within the specified time frame and with the highest possible quality.',
    publicOverview: {
      en: "Four thousand square meters of Italian Carrara marble, restored piece by piece. At Al-Fasqiya Palace in Shubra El-Kheima, SUMMIT and partner The Stone Shop brought the palace's marble back to life and handed it over on time.",
      ar: 'أربعة آلاف متر مربع من رخام كرارا الإيطالي أُعيد ترميمها بدقة. في قصر الفسقية بشبرا الخيمة، أعادت سوميت بالشراكة مع The Stone Shop الحياة لرخام القصر وسلّمته في الموعد المحدد.',
    },
    shortOverview: {
      en: 'Restoration of all marble works at Al-Fasqiya Palace in Shubra El-Kheima: about 4,000 m² of Italian Carrara marble. Carried out with our partner The Stone Shop and delivered on schedule to a high standard of craftsmanship.',
      ar: 'ترميم كامل لأعمال الرخام في قصر الفسقية بشبرا الخيمة، بمساحة نحو 4000 م² من رخام كرارا الإيطالي. نُفّذ المشروع بالشراكة مع شركة The Stone Shop، وسُلّم في موعده المحدد بأعلى مستوى من الجودة.',
    },
    specifications: {
      client: { en: 'Rowad Modern Engineering', ar: 'رواد الهندسة الحديثة' },
      scope: { en: 'Restoration of all marble works at Al-Fasqiya Palace', ar: 'ترميم جميع أعمال الرخام بقصر الفسقية' },
      location: { en: 'Mohamed Ali Palace, Shubra El-Kheima', ar: 'قصر محمد علي، شبرا الخيمة' },
      projectDuration: { en: '12 months', ar: '12 شهرًا' },
      bua: '4,000 m²',
    },
    contentStatus: 'source-supplied', reviewNotes: [], pendingMedia: false, images: projectMedia['mohamed-ali-palace'],
  },
  {
    id: 'beit-al-razzaz', slug: 'beit-al-razzaz', title: { en: 'Beit Al-Razzaz', ar: 'بيت الرزاز' }, category: 'Heritage Restoration',
    inboxFolder: 'project-inbox/heritage-restoration/beit-al-razzaz/',
    historicalBackground: {
      en: 'Beit Al-Razzaz is a historic mansion in Darb Al Ahmar, Cairo, built in two principal stages.\n\nThe eastern part dates to the fifteenth century and was constructed during the reign of the Mamluk Sultan Qaitbay.\n\nIn the eighteenth century, Ahmed Katkhuda Al-Razzaz, a wealthy rice merchant, added the western part and connected the two sections into one complex.',
      ar: 'بيت الرزاز منزل تاريخي في الدرب الأحمر بالقاهرة، شُيّد على مرحلتين رئيسيتين.\n\nيرجع الجزء الشرقي إلى القرن الخامس عشر، وقد أُنشئ في عهد السلطان المملوكي قايتباي.\n\nوفي القرن الثامن عشر أضاف أحمد كتخدا الرزاز، أحد كبار تجار الأرز، الجزء الغربي وربط الجزأين ليشكّلا مجمعًا واحدًا.',
    },
    sourceOverview: 'Summit construction was responsible for the structural repair, adaptive reuse and renovation of eastern part of Bayt Al Razzaz.',
    publicOverview: {
      en: 'SUMMIT Construction carried out structural repair, adaptive reuse and renovation works for the eastern part of Beit Al-Razzaz.',
      ar: 'نفذت سوميت للإنشاءات أعمال الإصلاح الإنشائي وإعادة التوظيف والترميم في الجزء الشرقي من بيت الرزاز.',
    },
    specifications: {
      client: { en: 'Ministry of Tourism and Antiquities', ar: 'وزارة السياحة والآثار' },
      scope: { en: 'Restoration and rehabilitation of the house at the northeastern corner', ar: 'ترميم وتأهيل المنزل الواقع بالركن الشمالي الشرقي' },
      location: { en: 'Al Darb Al Ahmar, Cairo', ar: 'الدرب الأحمر، القاهرة' },
      projectDuration: { en: '10 months', ar: '10 أشهر' },
    },
    contentStatus: 'source-supplied', reviewNotes: [], pendingMedia: false, images: projectMedia['beit-al-razzaz'],
  },
  {
    id: 'safi-al-din-gowhar', slug: 'safi-al-din-gowhar', title: { en: 'Safi Al-Din Jawhar', ar: 'صفي الدين جوهر' }, category: 'Heritage Restoration',
    inboxFolder: 'project-inbox/heritage-restoration/safi-al-din-gowhar/',
    historicalBackground: {
      en: 'The monument was established by Safi Al-Din Jawhar Al-Nasiri Al-Maliki, also known as Sidi Muqaddam, during the reign of the Bahri Mamluk Sultan Baybars Al-Jashankir in 714 AH / 1314 AD. Located on Rukibiya Street off Al-Saliba Street in Cairo’s Al-Khalifa district, it occupies an irregular rectangular plan. An entrance hall leads to an open courtyard and to the burial dome, which is preceded on its southeastern side by a prayer area.',
      ar: 'أنشأ الأثر صفي الدين جوهر الناصري المالكي، المعروف أيضًا بسيدي مقدّم، في عهد السلطان المملوكي البحري بيبرس الجاشنكير سنة 714هـ / 1314م. يقع الأثر في شارع الركبية المتفرع من شارع الصليبة بحي الخليفة في القاهرة، ويشغل مساحة مستطيلة غير منتظمة. يؤدي الدهليز إلى فناء مكشوف وإلى قبة الدفن التي تسبقها من الجهة الجنوبية الشرقية مساحة للصلاة.',
    },
    sourceOverview: 'Summit Construction Company was assigned as a company specializing in restoration works and everything related to restoration. The company was assigned to implement dewatering system to Safi al-Din Dome.',
    publicOverview: {
      en: 'SUMMIT Construction was appointed as the specialist restoration contractor to implement a dewatering system for the Safi Al-Din Jawhar dome.',
      ar: 'أُسند إلى سوميت للإنشاءات، بصفتها مقاولًا متخصصًا في أعمال الترميم، تنفيذ نظام خفض منسوب المياه لقبة صفي الدين جوهر.',
    },
    specifications: {
      client: { en: 'Megawra Office (Dr. Mai El Abrashi)', ar: 'مكتب مجاورة (د. مي الإبراشي)' },
      scope: { en: 'Dewatering system', ar: 'تنفيذ نظام خفض منسوب المياه' },
      location: { en: 'Al-Saliba Street, Cairo', ar: 'شارع الصليبة، القاهرة' },
      projectDuration: { en: '5 months', ar: '5 أشهر' },
    },
    contentStatus: 'source-supplied', reviewNotes: [], pendingMedia: false, images: projectMedia['safi-al-din-gowhar'],
  },
  {
    id: 'st-andrews-church', slug: 'st-andrews-church', title: { en: 'St. Andrews Church', ar: 'كنيسة سانت أندروز' }, category: 'Heritage Restoration',
    inboxFolder: 'project-inbox/heritage-restoration/st-andrews-church/', historicalBackground: null,
    sourceOverview: 'summit Construction company was selected as a specialized company in restoration works to carry out structural restoration works for the floor of the main prayer hall.',
    publicOverview: {
      en: 'SUMMIT Construction was selected as the specialist restoration contractor to carry out structural restoration and reinforcement of the floor in the church’s main prayer hall.',
      ar: 'اختيرت سوميت للإنشاءات بصفتها مقاولًا متخصصًا في الترميم لتنفيذ أعمال الترميم والتدعيم الإنشائي لأرضية قاعة الصلاة الرئيسية بالكنيسة.',
    },
    specifications: {
      client: { en: 'Megawra Office (Dr. Mai El Abrashi)', ar: 'مكتب مجاورة (د. مي الإبراشي)' },
      scope: { en: 'Structural restoration and reinforcement of the main hall floor', ar: 'الترميم والتدعيم الإنشائي لأرضية القاعة الرئيسية' },
      location: { en: 'Emad Al-Din Street, Cairo', ar: 'شارع عماد الدين، القاهرة' },
      projectDuration: { en: '3 months', ar: '3 أشهر' },
    },
    contentStatus: 'source-supplied', reviewNotes: [], pendingMedia: false, images: projectMedia['st-andrews-church'],
  },
  {
    id: 'new-capital-administrations-district', slug: 'new-capital-administrations-district', title: { en: 'Transportation Ministry', ar: 'وزارة النقل' }, category: 'Construction',
    inboxFolder: 'project-inbox/construction/new-capital-administrations-district/', historicalBackground: null,
    sourceOverview: "Summit Construction has been assigned to execute the mechanical marble works for the Transportation Ministry in collaboration with Gama Construction at the New Administrative District. This prestigious project not only highlights Summit Construction's expertise in high-quality marble installation and precision craftsmanship but also adds significant value to the company's portfolio. The partnership with Gama Construction underscores Summit's capability to deliver exceptional results in large-scale, high-profile developments, further solidifying its reputation as a leader in the construction industry.",
    publicOverview: {
      en: 'SUMMIT Construction was appointed by GAMA Construction to execute the mechanical marble installation for the Transportation Ministry elevations in the Ministries District of the New Administrative Capital.',
      ar: 'أُسند إلى سوميت للإنشاءات من قِبل شركة جاما للإنشاءات تنفيذ أعمال التركيب الميكانيكي للرخام بواجهات وزارة النقل في حي الوزارات بالعاصمة الإدارية الجديدة.',
    },
    specifications: {
      client: { en: 'GAMA Construction', ar: 'جاما للإنشاءات' },
      scope: { en: 'Mechanical marble installation for the Transportation Ministry elevations', ar: 'التركيب الميكانيكي للرخام بواجهات وزارة النقل' },
      location: { en: 'Ministries District, New Administrative Capital', ar: 'حي الوزارات، العاصمة الإدارية الجديدة' },
      projectDuration: { en: '10 months', ar: '10 أشهر' },
    },
    contentStatus: 'source-supplied', reviewNotes: [], pendingMedia: false, images: projectMedia['new-capital-administrations-district'],
  },
  {
    id: 'stream-3', slug: 'stream-3', title: { en: 'Stream 3', ar: 'ستريم 3' }, category: 'Construction', inboxFolder: 'project-inbox/construction/stream-3/', historicalBackground: null,
    sourceOverview: 'Summit Construction Company was selected as the specialized contractor for finishing works in the Stream Live 3 project. The company successfully executed and delivered the project within the agreed-upon timeline while meeting all quality standards. This project has significantly contributed to Summit portfolio, showcasing their expertise and commitment to excellence in the field of finishing works.',
    publicOverview: {
      en: 'SUMMIT Construction was selected as the specialist finishing contractor for Stream 3 and completed the full finishing works for one building within the agreed programme and quality requirements.',
      ar: 'اختيرت سوميت للإنشاءات مقاولًا متخصصًا في أعمال التشطيبات بمشروع ستريم 3، ونفذت أعمال التشطيب الكامل لمبنى واحد وفق البرنامج الزمني ومتطلبات الجودة المتفق عليها.',
    },
    specifications: {
      client: { en: 'GAMA Construction', ar: 'جاما للإنشاءات' },
      scope: { en: 'Full finishing works for one building', ar: 'أعمال التشطيب الكامل لمبنى واحد' },
      location: { en: 'Cairo Festival City', ar: 'كايرو فيستيفال سيتي' },
      projectDuration: { en: '2 years', ar: 'سنتان' },
    },
    contentStatus: 'source-supplied', reviewNotes: [], pendingMedia: false, images: projectMedia['stream-3'],
  },
  {
    id: 'oriana-cairo-festival-city', slug: 'oriana-cairo-festival-city', title: { en: 'Oriana Villas', ar: 'فلل أوريانا' }, category: 'Construction', inboxFolder: 'project-inbox/construction/oriana-cairo-festival-city/', historicalBackground: null,
    sourceOverview: "Summit Construction was entrusted to implement the finishing works for 12 villas at Oriana Villas 3 CFC, delivering exceptional quality standards within the agreed project schedule. The team ensured precision in execution, meticulous attention to detail, and adherence to the highest standards of craftsmanship, resulting in luxurious and refined living spaces that met the client's expectations and project timelines.",
    publicOverview: {
      en: 'SUMMIT Construction delivered external finishing works for 12 villas at Oriana Villas 3 in Cairo Festival City, including blockwork, plastering, painting and marble works, within the agreed project programme.',
      ar: 'نفذت سوميت للإنشاءات أعمال التشطيبات الخارجية لعدد 12 فيلا في أوريانا فيلاز 3 بكايرو فيستيفال سيتي، وشملت أعمال المباني والمحارة والدهانات والرخام، وفق البرنامج الزمني المتفق عليه.',
    },
    specifications: {
      client: { en: 'GAMA Construction', ar: 'جاما للإنشاءات' },
      scope: { en: 'External finishing for 12 villas: blockwork, plastering, painting and marble', ar: 'التشطيبات الخارجية لعدد 12 فيلا: أعمال المباني والمحارة والدهانات والرخام' },
      location: { en: 'Cairo Festival City', ar: 'كايرو فيستيفال سيتي' },
      projectDuration: { en: '15 months', ar: '15 شهرًا' },
    },
    contentStatus: 'source-supplied', reviewNotes: [], pendingMedia: false, images: projectMedia['oriana-cairo-festival-city'],
  },
  {
    id: 'alto', slug: 'alto', title: { en: 'Uptown Cairo – Alto', ar: 'أب تاون كايرو – ألتو' }, category: 'Construction', inboxFolder: 'project-inbox/construction/alto/', historicalBackground: null,
    sourceOverview: 'Summit construction was committed to deliver two buildings in up town Cairo. With a commitment to excellence, we deliver this project with top-tier quality and efficiency.',
    publicOverview: {
      en: 'SUMMIT Construction delivered finishing works for two buildings in the Alto development at Uptown Cairo for ACC.',
      ar: 'نفذت سوميت للإنشاءات أعمال التشطيبات لمبنيين في مشروع ألتو بأب تاون كايرو لصالح شركة ACC.',
    },
    specifications: {
      client: 'ACC',
      scope: { en: 'External finishing: painting and marble works', ar: 'التشطيبات الخارجية: أعمال الدهانات والرخام' },
      location: { en: 'Uptown Cairo', ar: 'أب تاون كايرو' },
      projectDuration: { en: '15 months', ar: '15 شهرًا' },
    },
    contentStatus: 'source-supplied', reviewNotes: ['Client confirmation is required because a separate requirement refers to interior finishing, while the supplied project specifications state external painting and marble works.'], pendingMedia: false, images: projectMedia['alto'],
  },
  {
    id: 'down-town-1', slug: 'down-town-1', title: { en: 'Down Town 1', ar: 'داون تاون 1' }, category: 'Construction',
    inboxFolder: 'public/assets/projects/portfolio/DownTown 1/', historicalBackground: null,
    sourceOverview: '', publicOverview: null, detailsNote: pendingProjectDetails,
    specifications: { client: null, scope: null, location: null, projectDuration: null, bua: null, year: null },
    contentStatus: 'awaiting-project-details', reviewNotes: ['Description, scope, project phases, location, dates and duration require client confirmation.'], pendingMedia: false, images: projectMedia['down-town-1'],
  },
  {
    id: 'soma-bay', slug: 'soma-bay', title: { en: 'Soma Bay', ar: 'سوما باي' }, category: 'Construction',
    inboxFolder: 'project-inbox/construction/soma-bay/', historicalBackground: null,
    sourceOverview: '', publicOverview: null, detailsNote: pendingProjectDetails,
    specifications: { client: null, scope: null, location: null, projectDuration: null, bua: null, year: null },
    contentStatus: 'awaiting-project-details', reviewNotes: ['Client, scope, project phases, location, dates and duration require client confirmation.'], pendingMedia: false, images: projectMedia['soma-bay'],
  },
  {
    id: 'lakeview-residence', slug: 'lakeview-residence', title: { en: 'Lakeview Residence', ar: 'ليك فيو ريزيدنس' }, category: 'Residential Fit-Out', inboxFolder: 'project-inbox/residential-fit-out/lakeview-residence/', historicalBackground: null,
    sourceOverview: "Summit Construction was entrusted to carry out finishing works for one of the unique and simply luxurious fit-out projects at Lakeview. This project likely involved high-end interior finishes, attention to detail, and a focus on creating a luxurious yet understated aesthetic. Summit Construction's role would have included coordinating with designers, managing subcontractors, and ensuring the highest quality of craftsmanship to meet the client's expectations for a premium fit-out.",
    publicOverview: {
      en: 'SUMMIT Construction carried out turnkey finishing works for a residential fit-out project at Lakeview Residence in the Fifth Settlement.',
      ar: 'نفذت سوميت للإنشاءات أعمال التشطيبات المتكاملة لمشروع سكني في ليك فيو ريزيدنس بالتجمع الخامس.',
    },
    specifications: {
      client: null,
      scope: { en: 'Turnkey finishing works', ar: 'أعمال تشطيبات متكاملة بنظام تسليم المفتاح' },
      location: { en: 'Fifth Settlement, New Cairo', ar: 'التجمع الخامس، القاهرة الجديدة' },
      projectDuration: { en: '6 months', ar: '6 أشهر' },
    },
    contentStatus: 'source-contains-speculative-language', reviewNotes: ["The source uses 'likely' and 'would have'; do not publish those statements as confirmed achievements.", 'Client is not specified in the supplied source.'], pendingMedia: false, images: projectMedia['lakeview-residence'],
  },
  {
    id: 'marvel', slug: 'marvel', title: { en: 'Marvel', ar: 'مارفل' }, category: 'Residential Fit-Out', inboxFolder: 'project-inbox/residential-fit-out/marvel/', historicalBackground: null,
    sourceOverview: "Summit Construction was commissioned by the client to execute the finishing works for an exceptional and elegantly understated fit-out project at the Marvel Compound. This apartment project embodies a blend of sophistication and simplicity, showcasing luxurious design elements tailored to modern living. Summit Construction's expertise ensured meticulous attention to detail, seamless coordination with designers, and the delivery of a high-quality, refined living space that aligns with the client's vision of contemporary luxury.",
    publicOverview: {
      en: 'SUMMIT Construction executed turnkey finishing works for an apartment at Marvel Compound in the Fifth Settlement, coordinating the fit-out to deliver the approved residential design.',
      ar: 'نفذت سوميت للإنشاءات أعمال التشطيبات المتكاملة لشقة سكنية في كمبوند مارفل بالتجمع الخامس، مع تنسيق أعمال التجهيز الداخلي لتنفيذ التصميم السكني المعتمد.',
    },
    specifications: {
      client: null,
      scope: { en: 'Turnkey finishing works', ar: 'أعمال تشطيبات متكاملة بنظام تسليم المفتاح' },
      location: { en: 'Fifth Settlement, New Cairo', ar: 'التجمع الخامس، القاهرة الجديدة' },
      projectDuration: { en: '5 months', ar: '5 أشهر' },
    },
    contentStatus: 'source-supplied', reviewNotes: ['Client is not specified in the supplied source.'], pendingMedia: false, images: projectMedia['marvel'],
  },
  {
    id: 'bcbg', slug: 'bcbg', title: { en: 'BCBG', ar: 'بي سي بي جي' }, category: 'Retail Fit-Out', inboxFolder: 'project-inbox/retail-fit-out/bcbg/', historicalBackground: null,
    sourceOverview: 'SUMMIT CONSTRUCTION was entrusted with the execution of the BCBG project in collaboration with Fashion International Group. This unique project represents an excellent addition to our portfolio, showcasing our commitment to quality and precision in delivering specialized construction solutions.',
    publicOverview: 'SUMMIT CONSTRUCTION was entrusted with the execution of the BCBG project in collaboration with Fashion International Group. This unique project represents an excellent addition to our portfolio, showcasing our commitment to quality and precision in delivering specialized construction solutions.',
    specifications: { client: null, bua: '160 M²', location: 'Mall of Arabia', scope: 'Fully Finishing, MEP Works', projectDuration: '9 weeks', year: '2022' },
    contentStatus: 'source-supplied', reviewNotes: [], pendingMedia: false, images: projectMedia['bcbg'],
  },
  {
    id: 'bsb', slug: 'bsb', title: { en: 'BSB', ar: 'بي إس بي' }, category: 'Retail Fit-Out', inboxFolder: 'project-inbox/retail-fit-out/bsb/', historicalBackground: null,
    sourceOverview: "Summit Construction was commissioned by the client to execute the finishing works for an exceptional and elegantly understated fit-out project at the Marvel Compound. This apartment project embodies a blend of sophistication and simplicity, showcasing luxurious design elements tailored to modern living. Summit Construction's expertise ensured meticulous attention to detail, seamless coordination with designers, and the delivery of a high-quality, refined living space that aligns with the client's vision of contemporary luxury.",
    publicOverview: null,
    specifications: { client: null, bua: '140 M²', location: 'city stars', scope: 'Fully Furnishing - MEP Works - Furniture', projectDuration: '7 weeks', year: '2020' },
    contentStatus: 'awaiting-client-correction', reviewNotes: ["The supplied BSB overview incorrectly refers to the Marvel Compound residential project. Preserve the original wording as reference, but do not publish it as BSB's verified description."], pendingMedia: false, images: projectMedia['bsb'],
  },
  {
    id: 'desigual', slug: 'desigual', title: { en: 'Desigual', ar: 'ديسيغوال' }, category: 'Retail Fit-Out', inboxFolder: 'project-inbox/retail-fit-out/desigual/', historicalBackground: null,
    sourceOverview: "For the Desigual project, we delivered a fully furnished and turnkey solution within a tight 7-week schedule. All furniture and cladding components were imported directly from Spain, reflecting a unique and authentic design vision. Summit Construction's professional team expertly managed the careful installation, ensuring precision and high-quality finishes throughout. Committed to excellence, we successfully closed the project on time, meeting the highest quality standards and fully satisfying Fashion International Group's requirements.",
    publicOverview: "For the Desigual project, we delivered a fully furnished and turnkey solution within a tight 7-week schedule. All furniture and cladding components were imported directly from Spain, reflecting a unique and authentic design vision. Summit Construction's professional team expertly managed the careful installation, ensuring precision and high-quality finishes throughout. Committed to excellence, we successfully closed the project on time, meeting the highest quality standards and fully satisfying Fashion International Group's requirements.",
    specifications: { client: null, bua: '140 M²', location: 'cario festival mall', scope: 'Fully Furnishing, MEP Works, Furniture', projectDuration: '7 WEEKS', year: '2019' },
    contentStatus: 'source-supplied', reviewNotes: [], pendingMedia: false, images: projectMedia['desigual'],
  },
  {
    id: 'marina-rinaldi', slug: 'marina-rinaldi', title: { en: 'Marina Rinaldi', ar: 'مارينا رينالدي' }, category: 'Retail Fit-Out', inboxFolder: 'project-inbox/retail-fit-out/marina-rinaldi/', historicalBackground: null,
    sourceOverview: "Summit Construction was entrusted with the execution of the Marina project in 2021, located in City Stars with a built-up area of 180m². The scope of work encompassed full finishing—including fit-out and MEP services—and the precise installation of high-end furniture imported directly from Italy. Despite the tight schedule, the project was completed within an ambitious 8-week timeframe. This collaboration with Fashion International Group reflects Summit Construction's dedication to quality, attention to detail, and ability to deliver sophisticated results on time in premier commercial destinations.",
    publicOverview: null,
    specifications: { client: null, bua: '160 M²', location: 'City stars', scope: 'Fully Finishing - MEP - Furniture', projectDuration: '7 WEEKS', year: '2019' },
    sourceVariants: { overviewClaims: { year: '2021', bua: '180m²', projectDuration: '8-week timeframe' }, separateSpecifications: { year: '2019', bua: '160 M²', projectDuration: '7 WEEKS' } },
    contentStatus: 'awaiting-conflict-resolution', reviewNotes: ['The overview states 2021, 180m², and 8 weeks, while the separately supplied specifications state 2019, 160 M², and 7 weeks. Confirm all three fields before public display.'], pendingMedia: false, images: projectMedia['marina-rinaldi'],
  },
  {
    id: 'sky-offices', slug: 'sky-offices', title: { en: 'Sky Offices', ar: 'سكاي أوفيسز' }, category: 'Retail Fit-Out', inboxFolder: 'project-inbox/retail-fit-out/sky-offices/', historicalBackground: null,
    sourceOverview: 'Summit Construction proudly executed the Square Offices project in 2024 at Park Street, covering a built-up area of 230 m². Our experienced and dedicated team managed the full finishing, MEP works, and careful installation of furniture, all within an efficient 8-week timeline. This project exemplifies our commitment to delivering exceptional quality, precision, and timely completion, regardless of project complexity. We greatly appreciate the opportunity to collaborate with Sky Bond and value the trust they placed in our capabilities, reinforcing our dedication to building strong, lasting client relationships.',
    publicOverview: null,
    specifications: { client: null, bua: '230 M²', location: 'park street', scope: 'Fully Finishing - MEP - Furniture', projectDuration: '8 weeks', year: '2024' },
    sourceNamingReferences: ['SKY OFFICES', 'Square Offices', 'Sky Bond'],
    contentStatus: 'awaiting-client-correction', reviewNotes: ['The project heading says SKY OFFICES, while the overview calls it Square Offices and mentions Sky Bond. Confirm the naming relationship before public display.'], pendingMedia: false, images: projectMedia['sky-offices'],
  },
  {
    id: 'voda', slug: 'voda', title: { en: 'Voda', ar: 'فودا' }, category: 'Retail Fit-Out', inboxFolder: 'project-inbox/retail-fit-out/voda/', historicalBackground: null,
    sourceOverview: 'Summit Construction successfully completed the Voda project in 2019, located in Alexandria with a built-up area of 30 m². Our skilled team executed full finishing and MEP works with meticulous attention to detail, delivering high-quality results within a tight 4-week schedule. We take great pride in working with Niles Projects and appreciate the trust they placed in our expertise. This project highlights our commitment to precision, efficiency, and maintaining strong client partnerships regardless of project scale.',
    publicOverview: 'Summit Construction successfully completed the Voda project in 2019, located in Alexandria with a built-up area of 30 m². Our skilled team executed full finishing and MEP works with meticulous attention to detail, delivering high-quality results within a tight 4-week schedule. We take great pride in working with Niles Projects and appreciate the trust they placed in our expertise. This project highlights our commitment to precision, efficiency, and maintaining strong client partnerships regardless of project scale.',
    specifications: { client: null, bua: '30 M²', location: 'Alexandria', scope: 'Fully Finishing - MEP', projectDuration: '4 weeks', year: '2019' },
    contentStatus: 'source-supplied', reviewNotes: [], pendingMedia: false, images: projectMedia['voda'],
  },
]

export const hasProjectMedia = projects.some((project) => !project.pendingMedia && project.images.length > 0)
