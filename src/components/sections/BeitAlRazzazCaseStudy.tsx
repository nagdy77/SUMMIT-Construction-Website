import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react'
import { assetUrl } from '../../lib/assets'
import { projectMedia } from '../../data/project-media.generated'
import { MediaCarousel, type CarouselMedia } from '../ui/MediaCarousel'

type Locale = 'en' | 'ar'
type Photo = { src: string; srcSet: string; alt: string; altAr?: string } & Pick<CarouselMedia, 'width' | 'height' | 'fit'>
type Pair = { id: string; before: Photo; after: Photo }

const editorialPhoto = (folder: string, stem: string, alt: string, altAr: string, largeWidth = 1200): Photo => ({
  src: `/assets/projects/portfolio/beit-al-razzaz/${folder}/${stem}-large.webp`,
  srcSet: `/assets/projects/portfolio/beit-al-razzaz/${folder}/${stem}-mobile.webp 480w, /assets/projects/portfolio/beit-al-razzaz/${folder}/${stem}-small.webp 720w, /assets/projects/portfolio/beit-al-razzaz/${folder}/${stem}-large.webp ${largeWidth}w`,
  alt,
  altAr,
})

const numberedGallery = (folder: string, count: number, enLabel: string, arLabel: string, start = 1) => Array.from({ length: count }, (_, offset) => {
  const index = start + offset
  const stem = String(index).padStart(2, '0')
  return editorialPhoto(folder, stem, `${enLabel} ${index}`, `${arLabel} ${index}`)
})

const northernComparisons: Pair[] = [
  { id: 'northern-window-corridor', before: editorialPhoto('northern-side', '09', 'Northern Side window corridor before restoration', 'ممر النوافذ بالمنطقة الشمالية قبل الترميم'), after: editorialPhoto('northern-side', '08', 'Northern Side window corridor after restoration', 'ممر النوافذ بالمنطقة الشمالية بعد الترميم') },
  { id: 'northern-staircase', before: editorialPhoto('northern-side', '07', 'Northern Side staircase before restoration', 'درج بالمنطقة الشمالية قبل الترميم'), after: editorialPhoto('northern-side', '06', 'Northern Side staircase after restoration', 'درج بالمنطقة الشمالية بعد الترميم') },
]

// Confirmed by the client as Phase 2 in December 2026. The files keep their original folder names.
const phaseTwoComparisons: Pair[] = [
  { id: 'phase-2-room-reconstruction', before: editorialPhoto('phase-1-northern/comparisons', '01-before', 'Beit Al-Razzaz room before reconstruction with exposed historic masonry', 'غرفة في بيت الرزاز قبل إعادة البناء مع ظهور البناء الحجري التاريخي'), after: editorialPhoto('phase-1-northern/comparisons', '01-after', 'Beit Al-Razzaz room after reconstruction', 'غرفة في بيت الرزاز بعد إعادة البناء') },
  { id: 'phase-2-interior-wall', before: editorialPhoto('phase-1-northern/comparisons', '02-before', 'Beit Al-Razzaz interior wall before restoration', 'جدار داخلي في بيت الرزاز قبل الترميم'), after: editorialPhoto('phase-1-northern/comparisons', '02-after', 'Beit Al-Razzaz interior wall after restoration', 'جدار داخلي في بيت الرزاز بعد الترميم') },
  { id: 'phase-2-corridor', before: editorialPhoto('phase-1-northern/comparisons', '03-before', 'Beit Al-Razzaz corridor during restoration', 'ممر في بيت الرزاز أثناء أعمال الترميم'), after: editorialPhoto('phase-1-northern/comparisons', '03-after', 'Beit Al-Razzaz corridor after restoration', 'ممر في بيت الرزاز بعد الترميم') },
  { id: 'phase-2-rooftop-structure', before: editorialPhoto('phase-1-northern/comparisons', '04-before', 'Beit Al-Razzaz rooftop structure before completion', 'الهيكل العلوي في بيت الرزاز قبل الاكتمال', 960), after: editorialPhoto('phase-1-northern/comparisons', '04-after', 'Beit Al-Razzaz rooftop structure after completion', 'الهيكل العلوي في بيت الرزاز بعد الاكتمال') },
]

const westernComparisons: Pair[] = [
  { id: 'western-window-bay', before: editorialPhoto('phase-2-western-wing/comparisons', '01-before', 'Western Wing window bay before floor restoration', 'منطقة نافذة بالجناح الغربي قبل ترميم الأرضية'), after: editorialPhoto('phase-2-western-wing/comparisons', '01-after', 'Western Wing window bay after floor restoration', 'منطقة نافذة بالجناح الغربي بعد ترميم الأرضية') },
  { id: 'western-stair', before: editorialPhoto('phase-2-western-wing/comparisons', '02-before', 'Western Wing interior before restoration', 'فراغ داخلي بالجناح الغربي قبل الترميم'), after: editorialPhoto('phase-2-western-wing/comparisons', '02-after', 'Western Wing interior after restoration', 'فراغ داخلي بالجناح الغربي بعد الترميم') },
  { id: 'western-room', before: editorialPhoto('phase-2-western-wing/comparisons', '03-before', 'Western Wing room before restoration', 'غرفة بالجناح الغربي قبل الترميم'), after: editorialPhoto('phase-2-western-wing/comparisons', '03-after', 'Western Wing room after restoration', 'غرفة بالجناح الغربي بعد الترميم') },
  { id: 'western-corridor-finish', before: editorialPhoto('phase-2-western-wing/gallery', '02', 'Western Wing corridor before restoration', 'ممر بالجناح الغربي قبل الترميم'), after: editorialPhoto('phase-2-western-wing/gallery', '01', 'Western Wing corridor after restoration', 'ممر بالجناح الغربي بعد الترميم') },
  { id: 'western-window-wall', before: editorialPhoto('phase-2-western-wing/gallery', '03', 'Western Wing window wall before restoration', 'جدار النوافذ بالجناح الغربي قبل الترميم'), after: editorialPhoto('phase-2-western-wing/gallery', '04', 'Western Wing window wall after restoration', 'جدار النوافذ بالجناح الغربي بعد الترميم') },
  { id: 'western-timber-window', before: editorialPhoto('phase-2-western-wing/gallery', '05', 'Western Wing timber window before restoration', 'نافذة خشبية بالجناح الغربي قبل الترميم'), after: editorialPhoto('phase-2-western-wing/gallery', '06', 'Western Wing timber window after restoration', 'نافذة خشبية بالجناح الغربي بعد الترميم') },
  { id: 'western-door-wall', before: editorialPhoto('phase-2-western-wing/gallery', '07', 'Western Wing doorway before restoration', 'مدخل بالجناح الغربي قبل الترميم'), after: editorialPhoto('phase-2-western-wing/gallery', '08', 'Western Wing doorway after restoration', 'مدخل بالجناح الغربي بعد الترميم') },
  { id: 'western-timber-ceiling', before: editorialPhoto('phase-2-western-wing/gallery', '09', 'Western Wing timber ceiling before restoration', 'سقف خشبي بالجناح الغربي قبل الترميم'), after: editorialPhoto('phase-2-western-wing/gallery', '10', 'Western Wing timber ceiling after restoration', 'سقف خشبي بالجناح الغربي بعد الترميم') },
  { id: 'western-window-room', before: editorialPhoto('phase-2-western-wing/gallery', '11', 'Western Wing window room before restoration', 'غرفة النوافذ بالجناح الغربي قبل الترميم'), after: editorialPhoto('phase-2-western-wing/gallery', '12', 'Western Wing window room after restoration', 'غرفة النوافذ بالجناح الغربي بعد الترميم') },
]

const westernWingNumbered = numberedGallery('phase-2-western-wing/gallery', 4, 'Western Wing restoration photograph', 'صورة من أعمال ترميم الجناح الغربي', 13)
// Photograph 17 shows the same façade as photograph 16 during plastering, so it sits directly before the completed view.
const westernFacadeDuringPlastering = editorialPhoto('phase-2-western-wing/gallery', '17', 'Western Wing façade of Beit Al-Razzaz during plastering, with the team working from scaffolding and the windows protected by plastic sheeting', 'واجهة الجناح الغربي لبيت الرزاز أثناء أعمال المحارة، وفريق العمل على السقالات والنوافذ مغطاة بأغطية بلاستيكية للحماية')
const westernWing = [...westernWingNumbered.slice(0, 3), westernFacadeDuringPlastering, westernWingNumbered[3]]
const qaitbayAll = numberedGallery('qaitbay-main-hall', 17, 'Qaitbay’s Seat Main Hall restoration photograph', 'صورة من أعمال ترميم مقعد قايتباي – القاعة الرئيسية')
const qaitbayComparisons: Pair[] = [
  {
    id: 'qaitbay-exterior-restoration',
    // Before: client-edited copy of photograph 09 with the scaffolding digitally removed.
    // After: unedited photograph supplied by the owners in December 2026, cropped to the same framing.
    before: editorialPhoto('qaitbay-main-hall', '21', 'Qaitbay’s Seat exterior before restoration, scaffolding digitally removed', 'الواجهة الخارجية لمقعد قايتباي قبل الترميم، مع إزالة السقالات رقميًا'),
    after: editorialPhoto('qaitbay-main-hall', '23', 'Qaitbay’s Seat exterior after restoration', 'الواجهة الخارجية لمقعد قايتباي بعد الترميم'),
  },
]
// Full ceiling views supplied by the owners in December 2026. They are not before/after pairs.
const qaitbayCeilings: Photo[] = [
  editorialPhoto('qaitbay-main-hall', '19', 'Painted timber ceiling with a central floral panel and dark green borders in Qaitbay’s Seat Main Hall at Beit Al-Razzaz', 'سقف خشبي ملوّن تتوسطه لوحة بزخارف نباتية وتحيط به إطارات خضراء داكنة في القاعة الرئيسية بمقعد قايتباي في بيت الرزاز'),
  editorialPhoto('qaitbay-main-hall', '20', 'Painted timber ceiling with a large circular design beside coloured-glass windows in Qaitbay’s Seat Main Hall at Beit Al-Razzaz', 'سقف خشبي ملوّن يتوسطه تصميم دائري كبير بجوار نوافذ الزجاج الملوّن في القاعة الرئيسية بمقعد قايتباي في بيت الرزاز'),
]
// Finished exterior photographs supplied by the owners in December 2026.
const qaitbayExterior: Photo[] = [
  editorialPhoto('qaitbay-main-hall', '24', 'Courtyard façade at Beit Al-Razzaz with a large timber mashrabiya above arched windows and striped stonework', 'واجهة الفناء في بيت الرزاز وتعلوها مشربية خشبية كبيرة فوق نوافذ معقودة وحجر مخطط'),
  editorialPhoto('qaitbay-main-hall', '25', 'White restored façade beside timber mashrabiyas overlooking the courtyard palm at Beit Al-Razzaz', 'واجهة بيضاء مرممة بجوار مشربيات خشبية تطل على نخلة الفناء في بيت الرزاز'),
  editorialPhoto('qaitbay-main-hall', '26', 'Close view of the restored white façade with timber lattice windows and a terrace railing at Beit Al-Razzaz', 'منظر قريب للواجهة البيضاء المرممة بنوافذ خشبية شبكية ودرابزين الشرفة في بيت الرزاز'),
  editorialPhoto('qaitbay-main-hall', '27', 'Wider view of the courtyard façade at Beit Al-Razzaz with its mashrabiya, arched windows and timber doors', 'منظر أوسع لواجهة الفناء في بيت الرزاز بالمشربية والنوافذ المعقودة والأبواب الخشبية'),
]
const qaitbayGallery: Photo[] = [
  ...qaitbayExterior,
  ...qaitbayCeilings,
  ...qaitbayAll.filter((_, index) => ![4, 6, 8, 11].includes(index)),
  {
    ...editorialPhoto('qaitbay-main-hall', '18',
      'Sunlight filtering through a lattice window behind scaffolding inside Beit Al-Razzaz',
      'ضوء الشمس يتسلل عبر نافذة شبكية خلف السقالات داخل بيت الرزاز',
      941),
    width: 941,
    height: 1672,
    fit: 'contain',
  },
]
const archiveViews = numberedGallery('archive-views', 3, 'Historic view of Beit Al-Razzaz', 'صورة تاريخية لبيت الرزاز')
const carpentryAll = numberedGallery('carpentry-workshop', 11, 'Carpentry Workshop restoration photograph', 'صورة من ترميم ورشة النجارة')
const carpentryComparisons: Pair[] = [
  {
    id: 'carpentry-workshop-interior',
    before: carpentryAll[10],
    after: carpentryAll[0],
  },
  {
    id: 'carpentry-workshop-ceiling',
    before: carpentryAll[7],
    after: carpentryAll[5],
  },
]
const carpentryGallery = carpentryAll.filter((_, index) => ![0, 5, 6, 7, 10].includes(index))

// Photographs 1-5 come from the generated portfolio media (built from the inbox originals), so their
// sizes always match the project data and the page's prerendered cover preload.
const mainNorthernText: readonly (readonly [string, string])[] = [
  ['Courtyard view of Beit Al-Razzaz', 'منظر للفناء في بيت الرزاز'],
  ['Historic masonry and timber detail', 'تفصيل للحجر التاريخي والعناصر الخشبية'],
  ['Interior stair and restored historic fabric', 'درج داخلي وعناصر معمارية تاريخية مرممة'],
  ['View upward through historic timber structure', 'منظر علوي للعناصر الخشبية التاريخية'],
  ['Restored interior stair detail', 'تفصيل لدرج داخلي مرمم'],
]
const mainNorthernPhotos: Photo[] = projectMedia['beit-al-razzaz'].slice(0, 5).map((image, index) => ({
  src: image.src,
  srcSet: image.srcSet,
  alt: mainNorthernText[index][0],
  altAr: mainNorthernText[index][1],
}))

const northern: Photo[] = [
  ...mainNorthernPhotos,
  ...numberedGallery('northern-side', 9, 'Northern side architectural photograph', 'صورة معمارية للجانب الشمالي', 6),
]
const northernGallery = northern.filter((_, index) => ![0, 5, 6, 7, 8, 12, 13].includes(index))

// Courtyard, rooftop and brickwork photographs confirmed by the client as Phase 2 in December 2026.
const phaseTwoCourtyardAndRooftop: Photo[] = [
  editorialPhoto('northern-side', '15', 'Beit Al-Razzaz courtyard during restoration, with scaffolding beside the timber mashrabiya and striped stone masonry', 'فناء بيت الرزاز أثناء أعمال الترميم، والسقالات بجوار المشربية الخشبية والبناء الحجري الأبلق'),
  editorialPhoto('northern-side', '13', 'Restored rooftop of Beit Al-Razzaz with a timber-framed window structure', 'سطح بيت الرزاز المرمم وعليه بناء بنافذة خشبية'),
  editorialPhoto('northern-side', '14', 'Front view of the timber-framed window structure on the rooftop of Beit Al-Razzaz', 'منظر أمامي للبناء ذي النافذة الخشبية على سطح بيت الرزاز'),
  editorialPhoto('northern-side', '16', 'Mason in a SUMMIT Construction vest working on a brick wall at Beit Al-Razzaz', 'بنّاء يرتدي سترة سوميت للإنشاءات أثناء العمل على جدار من الطوب في بيت الرزاز'),
]
const phaseTwoGallery = [...westernWing, ...phaseTwoCourtyardAndRooftop]

function ResponsiveImage({ image, eager = false, requested = true, locale = 'en', sizes = '(max-width: 760px) 100vw, 50vw', onLoad }: { image: Photo; eager?: boolean; requested?: boolean; locale?: Locale; sizes?: string; onLoad?: () => void }) {
  return <img src={requested ? assetUrl(image.src) : undefined} srcSet={requested ? image.srcSet.split(', ').map((item) => `${assetUrl(item.split(' ')[0])} ${item.split(' ')[1]}`).join(', ') : undefined} sizes={sizes} alt={locale === 'ar' ? image.altAr ?? 'صورة توثيقية من بيت الرزاز' : image.alt} width="1200" height="800" loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : 'low'} decoding="async" draggable="false" onLoad={onLoad} />
}

function PhotoGallery({ images, locale, label }: { images: Photo[]; locale: Locale; label: string }) {
  const carouselImages: CarouselMedia[] = images.map((image) => ({
    id: image.src,
    src: image.src,
    srcSet: image.srcSet,
    alt: locale === 'ar' ? image.altAr ?? 'صورة توثيقية من بيت الرزاز' : image.alt,
    width: image.width,
    height: image.height,
    fit: image.fit,
  }))
  return <MediaCarousel images={carouselImages} locale={locale} label={label} className="beit-photo-carousel" />
}

function Comparison({ item, locale, sizes = '(max-width: 760px) 48vw, 31vw' }: { item: Pair; locale: Locale; sizes?: string }) {
  const figureRef = useRef<HTMLElement>(null)
  const imageRef = useRef<HTMLDivElement>(null)
  const rangeRef = useRef<HTMLInputElement>(null)
  const pointerBoundsRef = useRef<DOMRect | null>(null)
  const [requested, setRequested] = useState(false)
  const [loaded, setLoaded] = useState(0)
  const labels = locale === 'en' ? { before: 'Before', after: 'After', compare: 'Reveal before and after photographs' } : { before: 'قبل', after: 'بعد', compare: 'مقارنة صور قبل الترميم وبعده' }
  const { before, after } = item
  useEffect(() => {
    const figure = figureRef.current
    if (!figure) return
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      setRequested(true)
      observer.disconnect()
    }, { rootMargin: '800px 0px', threshold: .01 })
    observer.observe(figure)
    return () => observer.disconnect()
  }, [])
  const applyPosition = useCallback((next: number) => {
    const position = Math.round(Math.max(0, Math.min(100, next)))
    imageRef.current?.style.setProperty('--comparison-position', `${position}%`)
    if (rangeRef.current) {
      rangeRef.current.value = String(position)
      rangeRef.current.setAttribute('aria-valuetext', `${position}%`)
    }
  }, [])
  const setFromPointer = (event: React.PointerEvent<HTMLDivElement>) => {
    const bounds = pointerBoundsRef.current ?? event.currentTarget.getBoundingClientRect()
    applyPosition((event.clientX - bounds.left) / bounds.width * 100)
  }
  const markLoaded = useCallback(() => setLoaded((count) => Math.min(2, count + 1)), [])
  const ready = loaded === 2
  return <figure ref={figureRef} className={`beit-comparison${ready ? ' is-ready' : ' is-loading'}`} dir="ltr" aria-busy={!ready}>
    <div ref={imageRef} className="beit-comparison-image" style={{ '--comparison-position': '50%' } as CSSProperties} onPointerDown={(event) => { pointerBoundsRef.current = event.currentTarget.getBoundingClientRect(); event.currentTarget.setPointerCapture(event.pointerId); setFromPointer(event) }} onPointerMove={(event) => { if (event.currentTarget.hasPointerCapture(event.pointerId)) setFromPointer(event) }} onPointerUp={(event) => { pointerBoundsRef.current = null; if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId) }} onPointerCancel={(event) => { pointerBoundsRef.current = null; if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId) }}><ResponsiveImage image={before} requested={requested} locale={locale} sizes={sizes} onLoad={markLoaded} /><div className="beit-comparison-after"><ResponsiveImage image={after} requested={requested} locale={locale} sizes={sizes} onLoad={markLoaded} /></div><span className="beit-photo-label beit-photo-label--before">{labels.before}</span><span className="beit-photo-label beit-photo-label--after">{labels.after}</span><span className="beit-comparison-divider" aria-hidden="true" /></div>
    <input ref={rangeRef} aria-label={labels.compare} aria-valuetext="50%" type="range" min="0" max="100" step="1" defaultValue="50" onInput={(event) => applyPosition(Number(event.currentTarget.value))} />
  </figure>
}

export function BeitAlRazzazCaseStudy({ locale }: { locale: Locale }) {
  const isArabic = locale === 'ar'
  return <div className={`beit-case-study${isArabic ? ' is-arabic' : ''}`} dir={locale === 'ar' ? 'rtl' : 'ltr'}>
    <figure className="beit-hero-photo"><ResponsiveImage image={northern[0]} eager locale={locale} sizes="100vw" /><figcaption>{isArabic ? 'المرحلة الأولى – المنطقة الشمالية · الفناء التاريخي لبيت الرزاز' : 'Phase 1 – Northern Side · The historic courtyard at Beit Al-Razzaz'}</figcaption></figure>
    <section className="beit-story" aria-labelledby="beit-story-heading">
      <div><p className="eyebrow">{isArabic ? 'الخلفية التاريخية' : 'Historical Background'}</p><h2 id="beit-story-heading">{isArabic ? 'بيت الرزاز عبر العصرين المملوكي والعثماني' : 'A Mamluk mansion expanded in the Ottoman era'}</h2></div>
      <div className="beit-story-copy">{(isArabic ? [
        'بيت الرزاز منزل تاريخي مهيب يقع في قلب حي الدرب الأحمر بالقاهرة، وقد شُيّد المجمع على مرحلتين تاريخيتين.',
        'الأصول المملوكية: يرجع الجزء الشرقي من المجمع إلى القرن الخامس عشر، وقد أُنشئ في عهد السلطان المملوكي قايتباي. ويجسد هذا الجزء عظمة العمارة المملوكية وما تتميز به من تفاصيل معمارية دقيقة.',
        'التوسعة العثمانية: خلال القرن الثامن عشر أضاف أحمد كتخدا الرزاز، وهو أحد كبار تجار الأرز، الجزء الغربي. وربطت هذه التوسعة بين الجزأين لتنشئ مجمعًا معماريًا واسعًا ومهيبًا.',
      ] : [
        'Beit Al-Razzaz is a magnificent historic mansion located in the heart of Cairo’s Darb Al-Ahmar district. The complex was built in two historical stages.',
        'Mamluk Origins: The eastern part of the complex dates back to the fifteenth century and was built during the reign of the Mamluk Sultan Qaitbay. This section showcases the grandeur and intricate architectural details characteristic of the Mamluk era.',
        'Ottoman Expansion: During the eighteenth century, the western part was added by Ahmed Katkhuda Al-Razzaz, a wealthy rice merchant. This expansion connected the two sections, creating a vast and impressive architectural complex.',
      ]).map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>
    </section>

    <nav className="beit-phase-navigation" aria-label={isArabic ? 'أقسام مشروع بيت الرزاز' : 'Beit Al-Razzaz project sections'}>
      <a href="#beit-phase-1"><span>01</span><strong>{isArabic ? 'المرحلة الأولى – المنطقة الشمالية' : 'Phase 1 – Northern Side'}</strong></a>
      <a href="#beit-phase-2"><span>02</span><strong>{isArabic ? 'المرحلة الثانية – الجناح الغربي ومقعد قايتباي' : 'Phase 2 – Western Wing and Qaitbay’s Seat'}</strong></a>
      <a href="#beit-carpentry"><span>03</span><strong>{isArabic ? 'المرحلة الثالثة – ورشة النجارة' : 'Phase 3 – Carpentry Workshop'}</strong></a>
    </nav>

    <section id="beit-phase-1" className="beit-gallery-section beit-phase-section" aria-labelledby="beit-phase-1-heading">
      <header className="beit-section-heading"><p className="eyebrow">{isArabic ? 'المرحلة الأولى' : 'Phase 1'}</p><h2 id="beit-phase-1-heading">{isArabic ? 'المرحلة الأولى – المنطقة الشمالية' : 'Phase 1 – Northern Side'}</h2><p>{isArabic ? 'مقارنات قبل الترميم وبعده وصور من المنطقة الشمالية.' : 'Before-and-after comparisons and photographs from the Northern Side.'}</p></header>
      <div className="beit-pair-grid">{northernComparisons.map((item) => <article className="beit-photo-pair" key={item.id}><Comparison item={item} locale={locale} /></article>)}</div>
      <h3 className="beit-subsection-heading">{isArabic ? 'صور المنطقة الشمالية' : 'Northern Side gallery'}</h3>
      <PhotoGallery images={northernGallery} locale={locale} label={isArabic ? 'معرض صور المنطقة الشمالية' : 'Northern Side gallery'} />
    </section>

    <section id="beit-phase-2" className="beit-gallery-section beit-phase-section" aria-labelledby="beit-phase-2-heading">
      <header className="beit-section-heading"><p className="eyebrow">{isArabic ? 'المرحلة الثانية' : 'Phase 2'}</p><h2 id="beit-phase-2-heading">{isArabic ? 'المرحلة الثانية – الجناح الغربي ومقعد قايتباي' : 'Phase 2 – Western Wing and Qaitbay’s Seat'}</h2><p>{isArabic ? 'مقارنات قبل الترميم وبعده وصور من الجناح الغربي ومقعد قايتباي.' : 'Before-and-after comparisons and photographs from the Western Wing and Qaitbay’s Seat.'}</p></header>
      <div className="beit-pair-grid">{[...phaseTwoComparisons, ...westernComparisons].map((item) => <article className="beit-photo-pair" key={item.id}><Comparison item={item} locale={locale} /></article>)}</div>
      <h3 className="beit-subsection-heading">{isArabic ? 'صور الجناح الغربي والفناء والسطح' : 'Western Wing, courtyard and rooftop gallery'}</h3>
      <PhotoGallery images={phaseTwoGallery} locale={locale} label={isArabic ? 'معرض صور الجناح الغربي والفناء والسطح' : 'Western Wing, courtyard and rooftop gallery'} />
      <section id="beit-qaitbay" className="beit-phase-section" aria-labelledby="beit-qaitbay-heading">
        <h3 id="beit-qaitbay-heading" className="beit-subsection-heading">{isArabic ? 'مقعد قايتباي' : 'Qaitbay’s Seat'}</h3>
        <div className="beit-pair-grid beit-pair-grid--single">{qaitbayComparisons.map((item) => <article className="beit-photo-pair" key={item.id}><Comparison item={item} locale={locale} sizes="(max-width: 760px) 92vw, 46rem" /></article>)}</div>
        <h4 className="beit-subsection-heading">{isArabic ? 'صور القاعة الرئيسية بمقعد قايتباي' : 'Qaitbay’s Seat Main Hall gallery'}</h4>
        <PhotoGallery images={qaitbayGallery} locale={locale} label={isArabic ? 'معرض صور مقعد قايتباي – القاعة الرئيسية' : 'Qaitbay’s Seat Main Hall gallery'} />
      </section>
    </section>

    <section id="beit-carpentry" className="beit-gallery-section" aria-labelledby="beit-carpentry-heading">
      <header className="beit-section-heading"><p className="eyebrow">{isArabic ? 'المرحلة الثالثة' : 'Phase 3'}</p><h2 id="beit-carpentry-heading">{isArabic ? 'المرحلة الثالثة – ورشة النجارة' : 'Phase 3 – Carpentry Workshop'}</h2></header>
      <dl className="beit-section-funding"><div><dt>{isArabic ? 'جهة التمويل' : 'Funding Entity'}</dt><dd>{isArabic ? 'السفارة الرومانية' : 'Romanian Embassy'}</dd></div></dl>
      <div className="beit-pair-grid">{carpentryComparisons.map((item) => <article className="beit-photo-pair" key={item.id}><Comparison item={item} locale={locale} /></article>)}</div>
      <PhotoGallery images={carpentryGallery} locale={locale} label={isArabic ? 'معرض صور ورشة النجارة' : 'Carpentry Workshop gallery'} />
    </section>

    <section className="beit-gallery-section" aria-labelledby="beit-archive-heading">
      <header className="beit-section-heading"><p className="eyebrow">{isArabic ? 'صور أرشيفية' : 'Archive views'}</p><h2 id="beit-archive-heading">{isArabic ? 'مشاهد تاريخية لبيت الرزاز' : 'Historic views of Beit Al-Razzaz'}</h2></header>
      <PhotoGallery images={archiveViews} locale={locale} label={isArabic ? 'معرض الصور التاريخية لبيت الرزاز' : 'Historic views of Beit Al-Razzaz gallery'} />
    </section>
  </div>
}
