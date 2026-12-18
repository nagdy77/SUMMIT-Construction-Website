import { mkdir, readdir, readFile, rm, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const inboxRoot = path.join(root, 'project-inbox')
const outputRoot = path.join(root, 'public', 'assets', 'projects', 'portfolio')
const categorySourceRoot = path.join(root, 'public', 'assets', 'projects', 'categories')
const categoryOutputRoot = path.join(categorySourceRoot, 'optimized')
const generatedDataPath = path.join(root, 'src', 'data', 'project-media.generated.ts')
const manifestPath = path.join(outputRoot, 'media-manifest.json')
// --only=<slug> rebuilds one gallery and leaves every other project's derivatives untouched.
const onlySlug = process.argv.find((argument) => argument.startsWith('--only='))?.slice('--only='.length)
const validExtensions = new Set(['.jpg', '.jpeg', '.png', '.webp', '.tif', '.tiff', '.avif', '.heic', '.heif'])
// Responsive widths for every generated photograph: 480 for cards and small phones, 720 for
// carousel slides, 1080 for full-width phone and tablet views (and the lightbox on phones),
// 1600 for desktop. Widths are capped at the source width; see responsiveWidthsFor().
const galleryWidths = [480, 720, 1080, 1600]
// One WebP quality for all widths. Tested against lossless references (SSIM): q80 -> q76 saves
// 15-19% with no visible change at 100%; lower settings save little more and soften texture.
const webpQuality = 76

// Optional bilingual alt text for numbered inbox photographs, keyed by slug and photograph number.
const inboxImageText = {
  'mohamed-ali-palace': {
    3: {
      alt: 'Restored pool courtyard at Mohamed Ali Palace, with the marble island at its centre and colonnaded galleries around the water',
      altAr: 'فناء حوض المياه المرمم في قصر محمد علي، تتوسطه الجزيرة الرخامية وتحيط به الأروقة ذات الأعمدة',
    },
  },
  'lakeview-residence': {
    // Moved from Marvel (formerly marvel/2.png): this washroom belongs to Lakeview Residence.
    5: {
      alt: 'Washroom at Lakeview Residence with textured stone-effect wall tiles, a backlit round mirror and a black veined pedestal basin',
      altAr: 'حمام في ليك فيو ريزيدنس بتكسيات جدارية بملمس حجري ومرآة دائرية بإضاءة خلفية وحوض قائم أسود معرّق',
    },
  },
}

// Cover photograph number for inbox projects whose cover is not 1.png. It is shown first; the
// others follow in number order and every file keeps its number.
const inboxCoverPhotograph = {
  // Chosen by the client in December 2026: the wide view of the lake.
  'mohamed-ali-palace': 3,
}

// Extra photographs for numbered inbox projects whose source lives outside the inbox,
// appended after the inbox photographs.
const inboxExtraPhotographs = {
  'mohamed-ali-palace': [
    // Added 11 December 2026 (client-enhanced): basin works, placed beside the other progress photograph (5).
    {
      number: 6,
      filename: '1000392794.jpg.jpeg',
      sourcePath: 'public/assets/projects/portfolio/mohamed-ali-palace/1000392794.jpg.jpeg',
      alt: 'Steel reinforcement laid across the fountain basin at Mohamed Ali Palace, with the central island and colonnaded galleries under restoration',
      altAr: 'حديد التسليح ممتد عبر أرضية حوض الفسقية في قصر محمد علي، مع الجزيرة الوسطى والأروقة ذات الأعمدة أثناء الترميم',
    },
  ],
  'st-andrews-church': [
    {
      number: 5,
      filename: '1000406462.jpg.jpeg',
      sourcePath: 'public/assets/projects/portfolio/st-andrews-church/1000406462.jpg.jpeg',
      alt: 'Workers placing and levelling concrete for the new floor slab inside St. Andrew’s Church',
      altAr: 'عمال يصبون الخرسانة ويسوّونها لتنفيذ بلاطة الأرضية الجديدة داخل كنيسة سانت أندروز',
    },
    {
      number: 6,
      filename: '1000406468.jpg.jpeg',
      sourcePath: 'public/assets/projects/portfolio/st-andrews-church/1000406468.jpg.jpeg',
      alt: 'Wide view of the St. Andrew’s Church nave during floor slab concrete works, framed by Gothic arches and stained-glass windows',
      altAr: 'منظر واسع لصحن كنيسة سانت أندروز أثناء أعمال خرسانة بلاطة الأرضية، تحيط به الأقواس القوطية والنوافذ الزجاجية المعشقة',
    },
    {
      number: 7,
      filename: '1000406469.jpg.jpeg',
      sourcePath: 'public/assets/projects/portfolio/st-andrews-church/1000406469.jpg.jpeg',
      alt: 'Freshly poured floor slab across the St. Andrew’s Church nave during restoration works',
      altAr: 'بلاطة أرضية حديثة الصب تمتد عبر صحن كنيسة سانت أندروز أثناء أعمال الترميم',
    },
  ],
  'oriana-cairo-festival-city': [
    {
      number: 6,
      filename: '1000406425.jpg.jpeg',
      sourcePath: 'public/assets/projects/portfolio/oriana-cairo-festival-city/1000406425.jpg.jpeg',
      alt: 'Elevated view of Oriana Villas during facade and external works, with multiple villa rows under construction',
      altAr: 'منظر علوي لفلل أوريانا أثناء أعمال الواجهات والتجهيزات الخارجية، مع صفوف متعددة من الفلل قيد الإنشاء',
    },
    {
      number: 7,
      filename: '1000417836.jpg.jpeg',
      sourcePath: 'public/assets/projects/portfolio/oriana-cairo-festival-city/1000417836.jpg.jpeg',
      alt: 'Completed Oriana Villa facade with warm terracotta accents, white framing and balcony railings under a blue sky',
      altAr: 'واجهة مكتملة لإحدى فلل أوريانا بلمسات طينية دافئة وإطارات بيضاء ودرابزينات للشرفات تحت سماء زرقاء',
    },
  ],
  marvel: [
    // Added 11 December 2026 (client-enhanced). Sequence: kitchen, shower, the same bathroom's vanity wall, then the guest washroom.
    // 1000250124.jpg.jpeg is intentionally excluded: it repeats the frame of photograph 2.
    {
      number: 3,
      filename: '1000292311.png',
      sourcePath: 'public/assets/projects/portfolio/marvel/1000292311.png',
      alt: 'Bathroom vanity at Marvel with a backlit LED mirror, black mixer tap and wall-hung grey cabinet against textured stone-effect tiles',
      altAr: 'وحدة حوض في حمام مشروع مارفل بمرآة LED بإضاءة خلفية وخلاط أسود وخزانة رمادية معلقة أمام تكسيات جدارية بملمس حجري',
    },
    {
      number: 4,
      filename: '1000090946.jpg.jpeg',
      sourcePath: 'public/assets/projects/portfolio/marvel/1000090946.jpg.jpeg',
      alt: 'Guest washroom at Marvel with a black veined vessel basin, a round strap-hung mirror and wave-textured wall tiles',
      altAr: 'حمام ضيوف في مشروع مارفل بحوض علوي أسود معرّق ومرآة دائرية معلقة بحزام وتكسيات جدارية بملمس متموج',
    },
  ],
}

const projectDefinitions = [
  ['heritage-restoration', 'mohamed-ali-palace', 'Mohamed Ali Palace'],
  ['heritage-restoration', 'st-andrews-church', 'St Andrews Church'],
  ['construction', 'new-capital-administrations-district', 'New Capital Administrations District'],
  ['construction', 'oriana-cairo-festival-city', 'Oriana Cairo Festival City'],
  ['construction', 'alto', 'Alto'],
  ['residential-fit-out', 'lakeview-residence', 'Lakeview Residence'],
  ['residential-fit-out', 'marvel', 'Marvel'],
  ['retail-fit-out', 'bcbg', 'BCBG'],
  ['retail-fit-out', 'bsb', 'BSB'],
  ['retail-fit-out', 'desigual', 'Desigual'],
  ['retail-fit-out', 'marina-rinaldi', 'Marina Rinaldi'],
  ['retail-fit-out', 'sky-offices', 'Sky Offices'],
  ['retail-fit-out', 'voda', 'Voda'],
].map(([category, slug, title]) => ({
  category,
  slug,
  title,
  ...(inboxImageText[slug] ? { imageText: inboxImageText[slug] } : {}),
  ...(inboxCoverPhotograph[slug] ? { coverNumber: inboxCoverPhotograph[slug] } : {}),
  ...(inboxExtraPhotographs[slug] ? { extraFiles: inboxExtraPhotographs[slug] } : {}),
})).concat([
  {
    category: 'construction',
    slug: 'stream-3',
    title: 'Stream 3',
    sourceFolder: 'stream-3',
    ignoreUnconfiguredFiles: true,
    files: [
      {
        filename: '1.png',
        sourcePath: 'project-inbox/construction/stream-3/1.png',
        alt: 'Architectural visualization of the Stream 3 residential buildings and landscaped courtyard',
        altAr: 'تصور معماري لمباني ستريم 3 السكنية والفناء المنسق',
      },
      {
        filename: 'FB_IMG_1602646775750.jpg',
        alt: 'Reinforcement and concrete works with the project team at Stream 3',
        altAr: 'أعمال التسليح والخرسانة بمشاركة فريق المشروع في ستريم 3',
      },
      {
        filename: 'WhatsApp Image 2023-07-23 at 01.18.15.jpg',
        alt: 'Aerial view of the Stream 3 buildings during structural construction',
        altAr: 'منظر جوي لمباني ستريم 3 خلال أعمال الإنشاءات الهيكلية',
      },
      {
        filename: 'WhatsApp Image 2024-04-16 at 12.05.14_443a6769.jpg',
        alt: 'Wide view of the Stream 3 residential buildings during facade finishing works',
        altAr: 'منظر واسع لمباني ستريم 3 السكنية خلال أعمال تشطيب الواجهات',
      },
      {
        filename: 'WhatsApp Image 2024-04-16 at 12.05.08_72fff8ce.jpg',
        alt: 'Stream 3 residential buildings with completed facades and ongoing site works',
        altAr: 'مباني ستريم 3 السكنية بواجهات مكتملة وأعمال موقع جارية',
      },
      {
        filename: 'WhatsApp Image 2024-04-16 at 12.05.13_8abe5df3.jpg',
        alt: 'Panoramic view of Stream 3 balconies and facade finishing works',
        altAr: 'منظر بانورامي لشرفات ستريم 3 وأعمال تشطيب الواجهات',
      },
      {
        filename: 'WhatsApp Image 2024-04-16 at 12.05.10_4393258b.jpg',
        alt: 'Low-angle view of completed balconies across the Stream 3 facades',
        altAr: 'منظر من زاوية منخفضة للشرفات المكتملة بواجهات ستريم 3',
      },
      {
        filename: 'WhatsApp Image 2024-04-16 at 12.05.14_77cf52fa.jpg',
        alt: 'Stream 3 residential facade viewed from the corner during final works',
        altAr: 'واجهة مبنى سكني في ستريم 3 من زاوية جانبية خلال الأعمال النهائية',
      },
      {
        filename: 'WhatsApp Image 2024-04-16 at 12.05.09_8fb55053.jpg',
        alt: 'Stream 3 facade with scaffolding during exterior finishing',
        altAr: 'واجهة ستريم 3 والسقالات أثناء أعمال التشطيبات الخارجية',
      },
      {
        filename: 'WhatsApp Image 2024-04-16 at 12.05.08_3c7052fe.jpg',
        alt: 'Upward view of Stream 3 balconies and pergola details',
        altAr: 'منظر علوي لشرفات ستريم 3 وتفاصيل البرجولات',
      },
      {
        filename: 'WhatsApp Image 2024-04-16 at 12.05.14_bc7b54c4.jpg',
        alt: 'Vertical view highlighting Stream 3 balcony geometry and roof pergolas',
        altAr: 'منظر رأسي يبرز التكوين الهندسي لشرفات ستريم 3 وبرجولات السطح',
      },
      {
        filename: '2.png',
        sourcePath: 'project-inbox/construction/stream-3/2.png',
        alt: 'Completed Stream 3 apartment interior with glazed balcony doors and polished stone flooring',
        altAr: 'تصميم داخلي مكتمل لإحدى وحدات ستريم 3 بأبواب زجاجية للشرفة وأرضيات حجرية مصقولة',
      },
      {
        filename: '3.png',
        sourcePath: 'project-inbox/construction/stream-3/3.png',
        alt: 'Stream 3 elevator lobby with stone cladding and timber ceiling detail',
        altAr: 'ردهة المصاعد في ستريم 3 بكسوة حجرية وتفاصيل سقف خشبي',
      },
      {
        filename: '4.png',
        sourcePath: 'project-inbox/construction/stream-3/4.png',
        alt: 'Stream 3 residential lobby with a timber apartment door and textured stone feature wall',
        altAr: 'ردهة سكنية في ستريم 3 بباب خشبي وجدار حجري بارز',
      },
    ],
  },
  {
    category: 'heritage-restoration',
    slug: 'safi-al-din-gowhar',
    title: 'Safi Al Din Gowhar',
    ignoreUnconfiguredFiles: true,
    files: [
      {
        filename: '1.png',
        sourcePath: 'project-inbox/heritage-restoration/safi-al-din-gowhar/1.png',
        alt: 'Completed aerial view of the Safi Al Din Gowhar project',
        altAr: 'منظر جوي مكتمل لمشروع صفي الدين جوهر',
      },
      {
        filename: '2.png',
        sourcePath: 'project-inbox/heritage-restoration/safi-al-din-gowhar/2.png',
        alt: 'Circular reinforcement work at the Safi Al Din Gowhar project',
        altAr: 'أعمال تسليح دائرية في مشروع صفي الدين جوهر',
      },
      {
        filename: '1000090924.jpg.jpeg',
        sourcePath: 'public/assets/projects/portfolio/safi-al-din-gowhar/1000090924.jpg.jpeg',
        alt: 'Excavation and circular foundation work at Safi Al Din Gowhar',
        altAr: 'أعمال الحفر والأساسات الدائرية في صفي الدين جوهر',
      },
      {
        filename: '1000090925.jpg.jpeg',
        sourcePath: 'public/assets/projects/portfolio/safi-al-din-gowhar/1000090925.jpg.jpeg',
        alt: 'Wide view of the excavation work at Safi Al Din Gowhar',
        altAr: 'منظر واسع لأعمال الحفر في صفي الدين جوهر',
      },
      {
        filename: '1000090921.jpg.jpeg',
        sourcePath: 'public/assets/projects/portfolio/safi-al-din-gowhar/1000090921.jpg.jpeg',
        alt: 'Site work on a reinforced circular structure at Safi Al Din Gowhar',
        altAr: 'أعمال الموقع على منشأ دائري مسلح في صفي الدين جوهر',
      },
      {
        filename: '1000090923.jpg.jpeg',
        sourcePath: 'public/assets/projects/portfolio/safi-al-din-gowhar/1000090923.jpg.jpeg',
        alt: 'Overhead view of curved reinforcement work at Safi Al Din Gowhar',
        altAr: 'منظر علوي لأعمال التسليح المنحنية في صفي الدين جوهر',
      },
      {
        filename: '1000090922.jpg.jpeg',
        sourcePath: 'public/assets/projects/portfolio/safi-al-din-gowhar/1000090922.jpg.jpeg',
        alt: 'Waterproofed circular structure during work at Safi Al Din Gowhar',
        altAr: 'منشأ دائري معزول أثناء العمل في صفي الدين جوهر',
      },
      {
        filename: '4.png',
        sourcePath: 'project-inbox/heritage-restoration/safi-al-din-gowhar/4.png',
        alt: 'Drainage installation work at the Safi Al Din Gowhar project',
        altAr: 'أعمال تركيب الصرف في مشروع صفي الدين جوهر',
      },
      {
        filename: '3.png',
        sourcePath: 'project-inbox/heritage-restoration/safi-al-din-gowhar/3.png',
        alt: 'Wall finishing work at the Safi Al Din Gowhar project',
        altAr: 'أعمال تشطيب الجدران في مشروع صفي الدين جوهر',
      },
      {
        filename: '5.png',
        sourcePath: 'project-inbox/heritage-restoration/safi-al-din-gowhar/5.png',
        alt: 'Site team working at the Safi Al Din Gowhar project',
        altAr: 'فريق الموقع يعمل في مشروع صفي الدين جوهر',
      },
      {
        filename: '1000251569.jpg.jpeg',
        sourcePath: 'public/assets/projects/portfolio/safi-al-din-gowhar/1000251569.jpg.jpeg',
        alt: 'Completed interior courtyard and staircase at Safi Al Din Gowhar',
        altAr: 'الفناء الداخلي والدرج بعد اكتمالهما في صفي الدين جوهر',
      },
      {
        filename: '1000251572.jpg.jpeg',
        sourcePath: 'public/assets/projects/portfolio/safi-al-din-gowhar/1000251572.jpg.jpeg',
        alt: 'Completed Safi Al Din Gowhar building seen from above',
        altAr: 'مبنى صفي الدين جوهر بعد اكتماله من منظور علوي',
      },
    ],
  },
  {
    category: 'heritage-restoration',
    slug: 'beit-al-razzaz',
    title: 'Beit Al Razzaz',
    publicAssetFolder: 'beit-al-razzaz/northern-side',
    // The five main photographs are built from their inbox originals. The folder also holds the
    // case study's -mobile/-small/-large files (prepare-beit-unified-media.mjs); only NN-WIDTH.webp
    // files are replaced here.
    ignoreUnconfiguredFiles: true,
    files: [1, 2, 3, 4, 5].map((number) => ({ filename: `${number}.png` })),
  },
  {
    category: 'construction', slug: 'down-town-1', title: 'Downtown 1 Mall', sourceFolder: 'DownTown 1',
    // Keep the original asset numbers. Photo 05 is part of Beit Al-Razzaz's Main Hall gallery.
    ignoreUnconfiguredFiles: true,
    files: [
      { number: 1, filename: 'Cover-Image.png', alt: 'Architectural rendering selected as the Downtown 1 Mall project cover', altAr: 'التصميم المعماري المختار غلافًا لمشروع داون تاون 1 مول' },
      { number: 2, filename: 'Sunlit Concrete Atrium Under Construction.png', alt: 'Sunlit concrete atrium under construction at Downtown 1 Mall', altAr: 'فناء خرساني مضاء طبيعيًا قيد الإنشاء في داون تاون 1 مول' },
      { number: 3, filename: 'Precision Above_ Summit Construction Crew.png', alt: 'SUMMIT crew members working beneath building services at Downtown 1 Mall', altAr: 'فريق سوميت يعمل أسفل تمديدات المبنى في داون تاون 1 مول' },
      { number: 4, filename: 'Warm Construction Corridor with Scaffolding.png', alt: 'Interior construction corridor with scaffolding at Downtown 1 Mall', altAr: 'ممر إنشاءات داخلي به سقالات في داون تاون 1 مول' },
      { number: 6, filename: '1000125144.jpg.jpeg', alt: 'Overhead building services installation at Downtown 1 Mall', altAr: 'تركيبات خدمات المبنى العلوية في داون تاون 1 مول' },
      { number: 7, filename: '1000125155.jpg.jpeg', alt: 'Building services work in progress at Downtown 1 Mall', altAr: 'أعمال خدمات المبنى قيد التنفيذ في داون تاون 1 مول' },
      { number: 8, filename: '1000125157.jpg.jpeg', alt: 'Site team inspecting overhead services at Downtown 1 Mall', altAr: 'فريق الموقع يعاين الخدمات العلوية في داون تاون 1 مول' },
      { number: 9, filename: '1000125163.jpg.jpeg', alt: 'Interior construction progress at Downtown 1 Mall', altAr: 'تقدم أعمال الإنشاءات الداخلية في داون تاون 1 مول' },
      { number: 10, filename: '1000125166.jpg.jpeg', alt: 'Installation work along an interior passage at Downtown 1 Mall', altAr: 'أعمال التركيبات داخل ممر في داون تاون 1 مول' },
      { number: 11, filename: '1000139570.jpg.jpeg', alt: 'Overhead service routes during construction at Downtown 1 Mall', altAr: 'مسارات الخدمات العلوية أثناء الإنشاء في داون تاون 1 مول' },
      { number: 12, filename: '1000139606.jpg.jpeg', alt: 'Interior construction corridor and scaffolding at Downtown 1 Mall', altAr: 'ممر إنشاءات داخلي وسقالات في داون تاون 1 مول' },
      { number: 13, filename: '1000139608.jpg.jpeg', alt: 'Construction work in progress at Downtown 1 Mall', altAr: 'أعمال الإنشاءات قيد التنفيذ في داون تاون 1 مول' },
      { number: 14, filename: '1000139609.jpg.jpeg', alt: 'Interior services installation at Downtown 1 Mall', altAr: 'تركيبات الخدمات الداخلية في داون تاون 1 مول' },
      { number: 15, filename: '1000142814.jpg.jpeg', alt: 'Interior fit-out progress at Downtown 1 Mall', altAr: 'تقدم أعمال التشطيبات الداخلية في داون تاون 1 مول' },
      { number: 16, filename: '1000142816.jpg.jpeg', alt: 'Interior construction detail at Downtown 1 Mall', altAr: 'تفاصيل الإنشاءات الداخلية في داون تاون 1 مول' },
      { number: 17, filename: '1000295507.jpg.jpeg', alt: 'SUMMIT site work at Downtown 1 Mall', altAr: 'أعمال سوميت في موقع داون تاون 1 مول' },
    ],
  },
  {
    category: 'construction',
    slug: 'soma-bay',
    title: 'Soma Bay',
    sourceFolder: 'Somabay/Somabay',
    // Client-enhanced source photographs (20, 21) live in the target folder beside their derivatives.
    ignoreUnconfiguredFiles: true,
    files: [
      // Confirmed by the client as the official Soma Bay cover in December 2026.
      { number: 16, rendering: true, filename: '1000403805.png', sourcePath: 'public/assets/projects/portfolio/Somabay/New-2026-12/1000403805.png', alt: 'Architectural rendering of the Soma Bay residential buildings and landscaped walkways at dusk', altAr: 'تصور معماري لمباني سوما باي السكنية وممراتها المنسقة وقت الغروب' },
      { number: 1, filename: '1000390018.jpg.jpeg', alt: 'Soma Bay construction site with reinforced concrete work in progress', altAr: 'موقع إنشاءات سوما باي وأعمال الخرسانة المسلحة قيد التنفيذ' },
      // Added 11 December 2026 (client-enhanced): wide site context, then the building in formwork.
      { number: 20, filename: 'IMG_20261210_145543.jpg.jpeg', sourcePath: 'public/assets/projects/portfolio/soma-bay/IMG_20261210_145543.jpg.jpeg', alt: 'Wide view of the Soma Bay site with a building in timber formwork and shoring beside a run of foundation formwork', altAr: 'منظر واسع لموقع سوما باي يظهر مبنى داخل الشدات والدعامات الخشبية بجوار امتداد شدات الأساسات' },
      { number: 21, filename: 'IMG_20261210_145618.jpg.jpeg', sourcePath: 'public/assets/projects/portfolio/soma-bay/IMG_20261210_145618.jpg.jpeg', alt: 'Soma Bay building enclosed in timber formwork and shoring, with formwork timber stacked on site', altAr: 'مبنى في سوما باي محاط بالشدات والدعامات الخشبية، مع أخشاب الشدات مرصوصة في الموقع' },
      { number: 17, filename: '1000420303.jpg.jpeg', sourcePath: 'public/assets/projects/portfolio/Somabay/New-2026-12/1000420303.jpg.jpeg', alt: 'Concrete being placed into timber foundation formwork at Soma Bay, with the pump truck and mixer behind', altAr: 'صب الخرسانة داخل الشدة الخشبية للأساسات في سوما باي وخلفها مضخة وخلاطة الخرسانة' },
      // Previously published.
      { number: 2, filename: '1000389458.jpg.jpeg', alt: 'Wide view of reinforced concrete works at Soma Bay', altAr: 'منظر واسع لأعمال الخرسانة المسلحة في سوما باي' },
      { number: 3, filename: '1000389459.jpg.jpeg', alt: 'Reinforced concrete construction progress at Soma Bay', altAr: 'تقدم أعمال الإنشاءات الخرسانية المسلحة في سوما باي' },
      { number: 4, filename: '1000389460.jpg.jpeg', alt: 'Reinforcement and formwork across the Soma Bay construction site', altAr: 'أعمال التسليح والشدات في موقع إنشاءات سوما باي' },
      { number: 5, filename: '1000389461.jpg.jpeg', alt: 'Structural construction work at Soma Bay', altAr: 'أعمال الإنشاءات الهيكلية في سوما باي' },
      { number: 6, filename: '1000389462.jpg.jpeg', alt: 'Concrete structure under construction at Soma Bay', altAr: 'منشأ خرساني قيد التنفيذ في سوما باي' },
      { number: 7, filename: '1000390017.jpg.jpeg', alt: 'Construction team working among reinforced concrete elements at Soma Bay', altAr: 'فريق الإنشاءات يعمل بين عناصر الخرسانة المسلحة في سوما باي' },
      { number: 8, filename: '1000390019.jpg.jpeg', alt: 'Construction activity and reinforcement work at Soma Bay', altAr: 'أنشطة الإنشاء وأعمال التسليح في سوما باي' },
      { number: 9, filename: '1000390020.jpg.jpeg', alt: 'Reinforcement work in progress at Soma Bay', altAr: 'أعمال التسليح قيد التنفيذ في سوما باي' },
      { number: 10, filename: '1000390021.jpg.jpeg', alt: 'Concrete construction detail at Soma Bay', altAr: 'تفاصيل الإنشاءات الخرسانية في سوما باي' },
      { number: 11, filename: '1000390029.jpg.jpeg', alt: 'Reinforcement installation in progress at Soma Bay', altAr: 'تركيب حديد التسليح قيد التنفيذ في سوما باي' },
      { number: 12, filename: '1000402918.jpg.jpeg', alt: 'Construction progress at the Soma Bay site', altAr: 'تقدم أعمال الإنشاءات في موقع سوما باي' },
      { number: 13, filename: '1000402927.jpg.jpeg', alt: 'Soma Bay construction site overview', altAr: 'منظر عام لموقع إنشاءات سوما باي' },
      { number: 14, filename: '1000402928.jpg.jpeg', alt: 'Ongoing site work at Soma Bay', altAr: 'أعمال الموقع الجارية في سوما باي' },
      { number: 15, filename: '1000402930.jpg.jpeg', alt: 'Structural work at the Soma Bay project', altAr: 'الأعمال الهيكلية في مشروع سوما باي' },
      // Added December 2026.
      { number: 18, filename: '1000420301.jpg.jpeg', sourcePath: 'public/assets/projects/portfolio/Somabay/New-2026-12/1000420301.jpg.jpeg', alt: 'Night-time slab pour at Soma Bay with the site team working across the reinforcement mesh', altAr: 'صب خرسانة البلاطة ليلًا في سوما باي وفريق الموقع يعمل فوق شبكة التسليح' },
      { number: 19, filename: '1000420300.jpg.jpeg', sourcePath: 'public/assets/projects/portfolio/Somabay/New-2026-12/1000420300.jpg.jpeg', alt: 'Freshly poured concrete advancing over slab reinforcement under floodlights at Soma Bay', altAr: 'خرسانة حديثة الصب تمتد فوق حديد تسليح البلاطة تحت كشافات الإضاءة في سوما باي' },
    ],
  },
  {
    category: 'residential-fit-out',
    slug: 'la-vista-villa',
    title: 'La Vista Villa',
    sourceFolder: 'La Vista Villa',
    ignoreUnconfiguredFiles: true,
    files: [
      { filename: 'IMG-20260210-WA0004.jpg', alt: 'Open-plan living and dining interior at La Vista Villa', altAr: 'التصميم الداخلي المفتوح لمنطقتي المعيشة وتناول الطعام في فيلا لا فيستا' },
      { filename: 'IMG-20260216-WA0045.jpg', alt: 'Illuminated entrance console and dining area at La Vista Villa', altAr: 'وحدة مدخل مضاءة ومنطقة تناول الطعام في فيلا لا فيستا' },
      { filename: 'IMG-20260210-WA0000.jpg', alt: 'Marble staircase and timber wall details at La Vista Villa', altAr: 'تفاصيل الدرج الرخامي والكسوات الخشبية في فيلا لا فيستا' },
      { filename: 'IMG-20260210-WA0006.jpg', alt: 'Contemporary kitchen with a marble island at La Vista Villa', altAr: 'مطبخ معاصر بجزيرة رخامية في فيلا لا فيستا' },
      { filename: 'IMG-20260302-WA0033(1).jpg', alt: 'Contemporary bedroom interior at La Vista Villa', altAr: 'التصميم الداخلي المعاصر لغرفة نوم في فيلا لا فيستا' },
      { filename: 'IMG-20260306-WA0019.jpg', alt: 'Bedroom dressing area and timber flooring at La Vista Villa', altAr: 'منطقة تبديل الملابس والأرضيات الخشبية في غرفة نوم بفيلا لا فيستا' },
      { filename: 'IMG-20260306-WA0021.jpg', alt: 'Walk-in wardrobe adjoining a bedroom at La Vista Villa', altAr: 'غرفة ملابس متصلة بغرفة نوم في فيلا لا فيستا' },
    ],
  },
  {
    category: 'retail-fit-out',
    slug: 'modern-business-innovator',
    title: 'Modern Business Innovator',
    sourceFolder: 'Modern Business Innovator',
    ignoreUnconfiguredFiles: true,
    files: [
      { filename: 'cover.jpeg', alt: 'Reception area with an illuminated Modern Business Innovator logo', altAr: 'منطقة الاستقبال وشعار مودرن بيزنس إنوفيتور المضاء' },
      { filename: 'IMG_2881.JPG.jpeg', alt: 'Illuminated Modern Business Innovator logo on a black slatted feature wall', altAr: 'شعار مودرن بيزنس إنوفيتور المضاء على جدار مميز بكسوة سوداء طولية' },
      { filename: 'IMG_7185.JPG.jpeg', alt: 'Illuminated timber joinery and concealed door inside the Modern Business Innovator office', altAr: 'أعمال نجارة خشبية مضاءة وباب مخفي داخل مكتب مودرن بيزنس إنوفيتور' },
      { filename: 'IMG_3672.JPG.jpeg', alt: 'Open-plan workspace with coordinated desks and architectural lighting', altAr: 'مساحة عمل مفتوحة بمكاتب متناسقة وإضاءة معمارية' },
      { filename: 'IMG_3662.JPG.jpeg', alt: 'Meeting room with a timber conference table and integrated display', altAr: 'غرفة اجتماعات بطاولة خشبية وشاشة مدمجة' },
      { filename: 'IMG_3663.JPG.jpeg', alt: 'Team office with custom desks and workplace values graphics', altAr: 'مكتب فريق بمكاتب مصممة خصيصًا ورسومات لقيم بيئة العمل' },
      { filename: 'IMG_3667.JPG.jpeg', alt: 'Shared office with timber workstations and a focus wall graphic', altAr: 'مكتب مشترك بمحطات عمل خشبية وتصميم جداري تحفيزي' },
      { filename: 'IMG_6500.JPG.jpeg', alt: 'Executive office with custom timber furniture and visitor seating', altAr: 'مكتب تنفيذي بأثاث خشبي مصمم خصيصًا ومقاعد للزوار' },
      { filename: 'IMG_6499.JPG.jpeg', alt: 'Executive office lounge with timber storage and motivational typography', altAr: 'ركن جلوس في المكتب التنفيذي مع وحدات تخزين خشبية وعبارات تحفيزية' },
      { filename: 'IMG_3660.JPG.jpeg', alt: 'Built-in service cabinetry inside the Modern Business Innovator office', altAr: 'وحدات خدمة مدمجة داخل مكتب مودرن بيزنس إنوفيتور' },
    ],
  },
  {
    category: 'retail-fit-out',
    slug: 'wajha-office',
    title: 'Wajha Development Head Office',
    // Off the website since 18 December 2026; see src/data/archived-projects.ts.
    archived: true,
    sourceFolder: 'Wajha Office',
    ignoreUnconfiguredFiles: true,
    files: [
      { filename: 'WhatsApp Image 2026-11-11 at 4.05.52 PM (1).jpeg', alt: 'SUMMIT team installing interior wall panels at the Wajha Development Head Office', altAr: 'فريق سوميت يركّب ألواح الجدران الداخلية في المقر الرئيسي لشركة واجهة للتطوير' },
      { filename: 'WhatsApp Image 2026-11-11 at 4.05.52 PM (2).jpeg', alt: 'Interior wall insulation installation at the Wajha Development Head Office', altAr: 'تركيب عزل الجدران الداخلية في المقر الرئيسي لشركة واجهة للتطوير' },
      { filename: 'WhatsApp Image 2026-11-11 at 4.05.52 PM.jpeg', alt: 'Interior partition construction at the Wajha Development Head Office', altAr: 'تنفيذ القواطع الداخلية في المقر الرئيسي لشركة واجهة للتطوير' },
    ],
  },
])

const categoryDefinitions = [
  ['heritage-restoration', 'Heritage Restoration.png'],
  ['construction', 'Construction.png'],
  ['residential-fit-out', 'Residental-Fit-Out.png'],
  ['retail-fit-out', 'Retail-Fit-Out.png'],
].map(([slug, source]) => ({ slug, source }))

async function resetGeneratedDirectory(targetDirectory, allowedRoot) {
  const target = path.resolve(targetDirectory)
  const boundary = `${path.resolve(allowedRoot)}${path.sep}`
  if (!target.startsWith(boundary)) throw new Error(`Refusing to clear generated output outside ${allowedRoot}: ${target}`)
  await rm(target, { recursive: true, force: true })
  await mkdir(target, { recursive: true })
}

async function resetGeneratedWebpDerivatives(targetDirectory, allowedRoot) {
  const target = path.resolve(targetDirectory)
  const boundary = `${path.resolve(allowedRoot)}${path.sep}`
  if (!target.startsWith(boundary)) throw new Error(`Refusing to clear generated derivatives outside ${allowedRoot}: ${target}`)
  await mkdir(target, { recursive: true })
  const entries = await readdir(target, { withFileTypes: true })
  await Promise.all(entries
    .filter((entry) => entry.isFile() && /^\d{2}-\d+\.webp$/i.test(entry.name))
    .map((entry) => rm(path.join(target, entry.name), { force: true })))
}

// The largest requested width is capped at the source width. Smaller widths within 15% of the
// source are skipped: they would cost almost as much as the full-size file and save nothing.
function responsiveWidthsFor(sourceWidth, requestedWidths) {
  const sorted = [...new Set(requestedWidths)].sort((a, b) => a - b)
  const largest = Math.min(sorted.at(-1), sourceWidth)
  return [...sorted.slice(0, -1).filter((width) => width < sourceWidth * 0.85 && width < largest), largest]
}

async function responsiveWebp(sourcePath, targetDirectory, stem, requestedWidths) {
  const metadata = await sharp(sourcePath).metadata()
  if (!metadata.width || !metadata.height) throw new Error(`Missing dimensions: ${sourcePath}`)
  const widths = responsiveWidthsFor(metadata.width, requestedWidths)
  const variants = []

  for (const width of widths) {
    const targetPath = path.join(targetDirectory, `${stem}-${width}.webp`)
    const info = await sharp(sourcePath)
      .rotate()
      .resize({ width, fit: 'inside', withoutEnlargement: true })
      .webp({ quality: webpQuality, effort: 6, smartSubsample: true })
      .toFile(targetPath)
    variants.push({ width: info.width, height: info.height, targetPath })
  }

  return variants
}

async function prepareProjects() {
  const generated = {}
  const manifest = { projects: {}, issues: [] }

  const requested = onlySlug ? projectDefinitions.filter((project) => project.slug === onlySlug) : projectDefinitions
  if (!requested.length) throw new Error(`Unknown project slug: ${onlySlug}`)
  // Archived projects keep their files on disk but are left out of the published data.
  const selected = requested.filter((project) => !project.archived)

  for (const project of selected) {
    const sourceDirectory = project.sourceFolder
      ? path.join(outputRoot, project.sourceFolder)
      : path.join(inboxRoot, project.category, project.slug)
    const targetDirectory = path.join(outputRoot, project.publicAssetFolder ?? project.slug)
    const entries = await readdir(sourceDirectory, { withFileTypes: true })
    const imageFilenames = entries
      .filter((entry) => entry.isFile() && validExtensions.has(path.extname(entry.name).toLowerCase()))
      .map((entry) => entry.name)
    let numberedFiles
    let unnumberedFiles
    if (project.files) {
      const supplied = new Set(imageFilenames)
      const missingFiles = project.files
        .filter(({ filename, sourcePath }) => !sourcePath && !supplied.has(filename))
        .map(({ filename }) => filename)
      if (missingFiles.length) throw new Error(`Missing configured photographs for ${project.slug}: ${missingFiles.join(', ')}`)
      numberedFiles = project.files.map((image, index) => ({ ...image, number: image.number ?? index + 1 }))
      unnumberedFiles = project.ignoreUnconfiguredFiles
        ? []
        : imageFilenames.filter((filename) => !project.files.some((image) => image.filename === filename)).sort((a, b) => a.localeCompare(b, 'en'))
    } else {
      const numberedCandidates = imageFilenames
        .map((filename) => {
          const match = /^([1-9]\d*)\.[^.]+$/i.exec(filename)
          return match ? { filename, number: Number.parseInt(match[1], 10) } : null
        })
        .filter(Boolean)
      numberedFiles = numberedCandidates
        .filter(({ filename, number }) => filename === `${number}.png`)
        .sort((a, b) => a.number - b.number)
        .map((image) => ({ ...image, ...project.imageText?.[image.number] }))
      unnumberedFiles = imageFilenames
        .filter((filename) => !numberedFiles.some((image) => image.filename === filename))
        .sort((a, b) => a.localeCompare(b, 'en'))
      const numberCounts = new Map()
      for (const image of numberedCandidates) numberCounts.set(image.number, (numberCounts.get(image.number) ?? 0) + 1)
      const duplicateNumbers = [...numberCounts].filter(([, count]) => count > 1).map(([number]) => number)
      const highestNumber = numberedFiles.at(-1)?.number ?? 0
      const canonicalNumbers = new Set(numberedFiles.map((image) => image.number))
      const missingNumbers = Array.from({ length: highestNumber }, (_, index) => index + 1).filter((number) => !canonicalNumbers.has(number))

      if (!numberedFiles.length) throw new Error(`No numbered PNG photographs found for ${project.slug}; expected 1.png, 2.png, ...`)
      if (!canonicalNumbers.has(1)) throw new Error(`Missing cover photograph for ${project.slug}: 1.png`)
      if (duplicateNumbers.length) throw new Error(`Duplicate photograph numbers for ${project.slug}: ${duplicateNumbers.join(', ')}`)
      if (missingNumbers.length) throw new Error(`Missing photograph numbers for ${project.slug}: ${missingNumbers.join(', ')}`)
      const extraFiles = project.extraFiles ?? []
      const collidingNumbers = extraFiles.filter((image) => canonicalNumbers.has(image.number)).map((image) => image.number)
      if (collidingNumbers.length) throw new Error(`Extra photograph numbers already used in the inbox for ${project.slug}: ${collidingNumbers.join(', ')}`)
      numberedFiles = [...numberedFiles, ...extraFiles]
      if (project.coverNumber) {
        const cover = numberedFiles.find((image) => image.number === project.coverNumber)
        if (!cover) throw new Error(`Configured cover photograph not found for ${project.slug}: ${project.coverNumber}`)
        numberedFiles = [cover, ...numberedFiles.filter((image) => image !== cover)]
      }
    }

    const projectIssues = unnumberedFiles.map((filename) => `Unnumbered image excluded from the ordered gallery: ${filename}`)
    for (const issue of projectIssues) {
      const message = `${project.slug}: ${issue}`
      manifest.issues.push(message)
      console.warn(`WARNING: ${message}`)
    }
    // Only this generator's own NN-WIDTH.webp derivatives are cleared, so source photographs and
    // other derivatives kept beside them (such as Beit Al-Razzaz's case-study files) are never deleted.
    await resetGeneratedWebpDerivatives(targetDirectory, outputRoot)
    const projectImages = []
    const manifestImages = []

    for (const { filename, number, alt, altAr, rendering, sourcePath: configuredSourcePath } of numberedFiles) {
      const sourcePath = configuredSourcePath ? path.join(root, configuredSourcePath) : path.join(sourceDirectory, filename)
      const stem = String(number).padStart(2, '0')
      const variants = await responsiveWebp(sourcePath, targetDirectory, stem, project.responsiveWidths ?? galleryWidths)
      const publicAssetFolder = project.publicAssetFolder ?? project.slug
      const publicVariants = variants.map((variant) => ({
        ...variant,
        src: `/assets/projects/portfolio/${publicAssetFolder}/${path.basename(variant.targetPath)}`,
      }))
      const largest = publicVariants.at(-1)
      const sourceMetadata = await sharp(sourcePath).metadata()
      projectImages.push({
        src: largest.src,
        srcSet: publicVariants.map((variant) => `${variant.src} ${variant.width}w`).join(', '),
        alt: alt ?? `${project.title} — project photograph ${number}`,
        ...(altAr ? { altAr } : {}),
        ...(rendering ? { rendering } : {}),
        label: `${project.title} — photograph ${number}`,
        fit: sourceMetadata.width / sourceMetadata.height < 0.82 ? 'contain' : 'cover',
        position: 'center',
        width: largest.width,
        height: largest.height,
      })
      manifestImages.push({
        number,
        sourceWidth: sourceMetadata.width,
        sourceHeight: sourceMetadata.height,
        variants: publicVariants.map(({ src, width, height }) => ({ src, width, height })),
      })
    }

    generated[project.slug] = projectImages
    manifest.projects[project.slug] = { category: project.category, cover: manifestImages[0]?.variants.at(-1)?.src ?? null, count: projectImages.length, issues: projectIssues, images: manifestImages }
  }

  await mkdir(outputRoot, { recursive: true })
  let generatedMedia = generated
  if (onlySlug) {
    // Merge the rebuilt gallery into the existing outputs, preserving project order.
    const previousManifest = JSON.parse(await readFile(manifestPath, 'utf8'))
    const previousSource = await readFile(generatedDataPath, 'utf8')
    const previousData = previousSource.slice(previousSource.indexOf('{', previousSource.indexOf('export const projectMedia = ')), previousSource.lastIndexOf(' as const satisfies'))
    generatedMedia = { ...JSON.parse(previousData), ...generated }
    manifest.projects = { ...previousManifest.projects, ...manifest.projects }
    for (const { slug } of projectDefinitions.filter((project) => project.archived)) {
      delete generatedMedia[slug]
      delete manifest.projects[slug]
    }
    manifest.issues = [...previousManifest.issues.filter((issue) => !issue.startsWith(`${onlySlug}:`)), ...manifest.issues]
  }
  await writeFile(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`, 'utf8')
  const generatedSource = `// Generated by scripts/prepare-project-portfolio-media.mjs.\n// Do not edit image assignments by hand; update the inbox and rerun the generator.\nimport type { ProjectImage } from './projects'\n\nexport const projectMedia = ${JSON.stringify(generatedMedia, null, 2)} as const satisfies Record<string, readonly ProjectImage[]>\n`
  await writeFile(generatedDataPath, generatedSource, 'utf8')
  return manifest
}

async function prepareCategories() {
  await resetGeneratedDirectory(categoryOutputRoot, categorySourceRoot)
  const categories = {}
  for (const category of categoryDefinitions) {
    const sourcePath = path.join(categorySourceRoot, category.source)
    const variants = await responsiveWebp(sourcePath, categoryOutputRoot, category.slug, [720, 1400])
    categories[category.slug] = variants.map((variant) => ({
      src: `/assets/projects/categories/optimized/${path.basename(variant.targetPath)}`,
      width: variant.width,
      height: variant.height,
    }))
  }
  await writeFile(path.join(categoryOutputRoot, 'media-manifest.json'), `${JSON.stringify({ categories }, null, 2)}\n`, 'utf8')
  return categories
}

const projectManifest = await prepareProjects()
const projectsOnly = Boolean(onlySlug) || process.argv.includes('--projects-only')
const categoryManifest = projectsOnly ? null : await prepareCategories()
const photoCount = Object.values(projectManifest.projects).reduce((total, project) => total + project.count, 0)
console.log(JSON.stringify({ projects: Object.keys(projectManifest.projects).length, photos: photoCount, categories: categoryManifest ? Object.keys(categoryManifest).length : 'unchanged', issues: projectManifest.issues }, null, 2))
