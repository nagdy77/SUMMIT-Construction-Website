import { useEffect, useRef, useState, type ReactNode } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Container } from '../components/ui/Container'
import { Header } from '../components/layout/Header'
import { Footer } from '../components/layout/Footer'
import { useCopy, useLocale } from '../content/site'
import { categoryLabels, publishedProjects, type ProjectCategory, type PortfolioProject } from '../data/portfolio'
import { routePath, sitePath } from '../lib/routes'
import { NotFoundPage as SharedNotFoundPage } from './NotFoundPage'
import { BeitAlRazzazCaseStudy } from '../components/sections/BeitAlRazzazCaseStudy'
import { MediaCarousel, type CarouselMedia } from '../components/ui/MediaCarousel'
import { PortfolioDownload } from '../components/ui/PortfolioDownload'
import { WhatsAppAction } from '../components/contact/WhatsAppAction'

gsap.registerPlugin(ScrollTrigger)

type ProjectFilter = 'all' | ProjectCategory

const projectFilters: ProjectFilter[] = ['all', 'Heritage Restoration', 'Construction', 'Residential Fit-Out', 'Retail Fit-Out']

const projectServiceSlugs: Record<ProjectCategory, string> = {
  'Heritage Restoration': 'restoration',
  Construction: 'construction',
  'Residential Fit-Out': 'residential-fit-out',
  'Retail Fit-Out': 'retail-fit-out',
}

const categoryCards: Array<{ category: ProjectCategory; image: string; srcSet: string }> = [
  { category: 'Heritage Restoration', image: '/assets/projects/categories/optimized/heritage-restoration-1400.webp', srcSet: '/assets/projects/categories/optimized/heritage-restoration-720.webp 720w, /assets/projects/categories/optimized/heritage-restoration-1400.webp 1400w' },
  { category: 'Construction', image: '/assets/projects/categories/optimized/construction-1400.webp', srcSet: '/assets/projects/categories/optimized/construction-720.webp 720w, /assets/projects/categories/optimized/construction-1400.webp 1400w' },
  { category: 'Residential Fit-Out', image: '/assets/projects/categories/optimized/residential-fit-out-1400.webp', srcSet: '/assets/projects/categories/optimized/residential-fit-out-720.webp 720w, /assets/projects/categories/optimized/residential-fit-out-1400.webp 1400w' },
  { category: 'Retail Fit-Out', image: '/assets/projects/categories/optimized/retail-fit-out-1400.webp', srcSet: '/assets/projects/categories/optimized/retail-fit-out-720.webp 720w, /assets/projects/categories/optimized/retail-fit-out-1400.webp 1400w' },
]

function projectFilterBucket(project: PortfolioProject): Exclude<ProjectFilter, 'all'> | null {
  return project.category
}

function filterLabel(filter: ProjectFilter, locale: 'en' | 'ar', allLabel: string) {
  if (filter === 'all') return allLabel
  return categoryLabels[locale][filter]
}

const inProgressLabel = { en: 'In progress', ar: 'قيد التنفيذ' }

/** Arabic counts agree with their noun (4 مشروعات, 20 مشروعًا) and are not zero-padded. */
function projectCount(count: number, locale: 'en' | 'ar') {
  if (locale === 'en') return { number: String(count).padStart(2, '0'), noun: 'Projects' }
  const lastTwo = count % 100
  return { number: String(count), noun: lastTwo >= 3 && lastTwo <= 10 ? 'مشروعات' : lastTwo >= 11 ? 'مشروعًا' : 'مشروع' }
}

function projectStatusLabel(project: PortfolioProject, locale: 'en' | 'ar') {
  const category = `${categoryLabels[locale][project.category]}${project.inProgress ? ` · ${inProgressLabel[locale]}` : ''}`
  if (project.categoryStatus !== 'tentative') return category
  return locale === 'en' ? `${category} · Tentative classification` : `${category} · تصنيف مبدئي`
}

function projectWorkingDescription(project: PortfolioProject, locale: 'en' | 'ar', brief = false) {
  if (project.mediaOnly) return ''
  if (brief && project.summary) return project.summary[locale]
  if (project.description) return project.description[locale]
  if (project.detailsNote) return project.detailsNote[locale]
  return locale === 'en'
    ? 'Replacement project photography is pending.'
    : 'صور المشروع البديلة قيد الاستكمال.'
}

function pendingMediaLabel(_project: PortfolioProject, locale: 'en' | 'ar') {
  return locale === 'en' ? 'Project photography pending' : 'صور المشروع قيد الاستكمال'
}

function PageFrame({ children }: { children: ReactNode }) {
  return <div className="site-shell page-shell flex min-h-screen flex-col bg-[var(--color-page)] text-[var(--color-ink)]"><a className="skip-link" href="#main-content">{useCopy().actions.skip}</a><Header /><main id="main-content" className="w-full flex-1">{children}</main><Footer /></div>
}

function EditorialHeader({ eyebrow, title, intro, children }: { eyebrow: string; title: string; intro?: string; children?: ReactNode }) {
  return <header className="editorial-page-heading brand-pattern-field brand-pattern-field--intro"><p className="eyebrow">{eyebrow}</p><h1>{title}</h1>{intro ? <p className="editorial-intro">{intro}</p> : null}{children}</header>
}

// Cards are 50vw (two columns) up to 1100px and 33vw above it, cropped to about 1.25:1. A cover wider
// than that is scaled to the card's height, so it needs proportionally more pixels across.
function cardImageSizes(cover: NonNullable<PortfolioProject['cover']>) {
  const scale = Math.max(1, (cover.width ?? 3) / (cover.height ?? 2) / 1.25)
  return `(max-width: 1100px) ${Math.round(50 * scale)}vw, ${Math.round(33 * scale)}vw`
}

function ProjectCard({ project, index }: { project: PortfolioProject; index: number }) {
  const locale = useLocale()
  const copy = useCopy()
  const description = projectWorkingDescription(project, locale, true)
  return <article className="portfolio-card" style={{ ['--card-index' as string]: index }}>
    <a className="portfolio-card-link" href={routePath(locale, 'project-detail', project.slug)} aria-label={`${copy.actions.explore}: ${project.title[locale]}`}>
      {project.cover ? <div className="portfolio-card-image"><img src={sitePath(project.cover.src)} srcSet={project.cover.srcSet?.split(', ').map((item) => `${sitePath(item.split(' ')[0])} ${item.split(' ')[1]}`).join(', ')} sizes={cardImageSizes(project.cover)} alt={project.cover.alt[locale]} width={project.cover.width ?? 1200} height={project.cover.height ?? 800} loading="lazy" fetchPriority="low" decoding="async" style={{ objectFit: project.cover.fit ?? 'cover', objectPosition: project.cover.position ?? 'center' }} /><span className="portfolio-card-index">{String(index + 1).padStart(2, '0')}</span></div> : <div className="portfolio-card-image portfolio-card-placeholder"><div className="portfolio-card-placeholder-copy"><strong>{project.title[locale]}</strong><span>{pendingMediaLabel(project, locale)}</span></div><span className="portfolio-card-index">{String(index + 1).padStart(2, '0')}</span></div>}
      <div className="portfolio-card-meta"><span>{projectStatusLabel(project, locale)}</span><span aria-hidden="true">↗</span></div>
      <h2>{project.title[locale]}</h2>
      {description ? <p>{description}</p> : null}
    </a>
  </article>
}

export function ProjectsPage() {
  const locale = useLocale()
  const copy = useCopy()
  const [filter, setFilter] = useState<ProjectFilter>('all')
  const pageRef = useRef<HTMLElement>(null)
  const gridRef = useRef<HTMLDivElement>(null)
  const filtered = filter === 'all' ? publishedProjects : publishedProjects.filter((project) => projectFilterBucket(project) === filter)
  const categoryCount = (category: ProjectFilter) => category === 'all' ? publishedProjects.length : publishedProjects.filter((project) => projectFilterBucket(project) === category).length
  const chooseFilter = (category: ProjectFilter) => {
    setFilter(category)
    window.requestAnimationFrame(() => gridRef.current?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' }))
  }
  useEffect(() => {
    const grid = gridRef.current
    if (!grid) return
    const media = gsap.matchMedia()
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const cards = grid.querySelectorAll<HTMLElement>('.portfolio-card')
      gsap.fromTo(cards, { autoAlpha: 0, y: 22, scale: .988 }, { autoAlpha: 1, y: 0, scale: 1, duration: .72, stagger: .065, ease: 'power3.out', clearProps: 'opacity,visibility,transform' })
    })
    return () => media.revert()
  }, [filter])
  return <PageFrame><section ref={pageRef} className="portfolio-page"><Container>
    <EditorialHeader eyebrow={copy.pages.projects.eyebrow} title={copy.pages.projects.title} intro={`${copy.pages.projects.intro} ${locale === 'en' ? `${publishedProjects.length} selected projects are shown here. SUMMIT has completed more than 80.` : `نعرض هنا ${publishedProjects.length} مشروعًا مختارًا، وقد أنجزت سوميت أكثر من 80 مشروعًا.`}`}><PortfolioDownload /></EditorialHeader>
    <section className="portfolio-category-showcase" aria-labelledby="portfolio-category-heading">
      <div className="portfolio-category-intro"><p className="eyebrow">{locale === 'en' ? 'Explore by discipline' : 'استكشف حسب التخصص'}</p><h2 id="portfolio-category-heading">{locale === 'en' ? 'Four disciplines. One standard of execution.' : 'أربعة تخصصات. معيار واحد للتنفيذ.'}</h2></div>
      <div className="portfolio-category-grid">{categoryCards.map((card, index) => <button key={card.category} type="button" className="portfolio-category-card" aria-pressed={filter === card.category} aria-controls="project-grid" onClick={() => chooseFilter(card.category)}>
        <img src={sitePath(card.image)} srcSet={card.srcSet.split(', ').map((item) => `${sitePath(item.split(' ')[0])} ${item.split(' ')[1]}`).join(', ')} sizes="50vw" alt="" loading="lazy" fetchPriority="low" decoding="async" aria-hidden="true" />
        <span className="portfolio-category-shade" aria-hidden="true" />
        <span className="portfolio-category-number">{String(index + 1).padStart(2, '0')}</span>
        <span className="portfolio-category-copy"><strong>{categoryLabels[locale][card.category]}</strong><span>{projectCount(categoryCount(card.category), locale).number} {projectCount(categoryCount(card.category), locale).noun}</span></span>
        <span className="portfolio-category-action" aria-hidden="true">↘</span>
      </button>)}</div>
    </section>
    <div className="portfolio-toolbar"><p>{projectCount(filtered.length, locale).number} <span>{projectCount(filtered.length, locale).noun}</span></p><div role="group" aria-label={copy.actions.filter} className="portfolio-filters">{projectFilters.map((category) => <button data-magnetic key={category} type="button" aria-pressed={filter === category} aria-controls="project-grid" onClick={() => chooseFilter(category)}><span>{filterLabel(category, locale, copy.actions.all)}</span><b aria-hidden="true">{projectCount(categoryCount(category), locale).number}</b></button>)}</div></div>
    <div id="project-grid" ref={gridRef} className="portfolio-grid" aria-live="polite">{filtered.map((project, index) => <ProjectCard key={project.id} project={project} index={index} />)}</div>
    <aside className="portfolio-contact"><p className="eyebrow">{copy.labels.contact}</p><h2>{locale === 'en' ? 'Every project begins with a clear brief.' : 'يبدأ كل مشروع بمتطلبات واضحة.'}</h2><WhatsAppAction intent="quote" className="text-link whatsapp-inline-action">{copy.actions.enquire}</WhatsAppAction></aside>
  </Container></section></PageFrame>
}

function Breadcrumbs({ items }: { items: Array<{ label: string; href?: string }> }) {
  return <nav aria-label="Breadcrumb" className="breadcrumbs"><ol>{items.map((item, index) => <li key={`${item.label}-${index}`}>{index ? <span aria-hidden="true">/</span> : null}{item.href ? <a href={item.href}>{item.label}</a> : <span aria-current="page">{item.label}</span>}</li>)}</ol></nav>
}

export function ProjectDetailPage({ slug }: { slug?: string }) {
  const locale = useLocale()
  const copy = useCopy()
  const project = publishedProjects.find((item) => item.slug === slug)
  if (!project) return <SharedNotFoundPage />
  const sameCategory = publishedProjects.filter((item) => item.id !== project.id && item.category === project.category)
  const related = [...sameCategory, ...publishedProjects.filter((item) => item.id !== project.id && item.category !== project.category)].slice(0, 2)
  const description = projectWorkingDescription(project, locale)
  const serviceSlug = projectServiceSlugs[project.category]
  const service = copy.serviceDetails.find((item) => item.slug === serviceSlug)
  const isBeit = project.slug === 'beit-al-razzaz'
  const overviewLabel = locale === 'en' ? 'Project Overview' : 'نظرة عامة على المشروع'
  const factLabels = locale === 'en'
    ? { client: 'Client', partner: 'Partner', location: 'Location', funding: 'Funding Entity', duration: 'Project duration', executionDuration: 'Duration', bua: 'Built-up area', area: 'Area', year: 'Year', startYear: 'Start year', status: 'Status' }
    : { client: 'العميل', partner: 'الشريك', location: 'الموقع', funding: 'جهة التمويل', duration: 'مدة المشروع', executionDuration: 'مدة التنفيذ', bua: 'المساحة المبنية', area: 'المساحة', year: 'السنة', startYear: 'سنة البدء', status: 'الحالة' }
  const facts = [
    project.client ? { label: factLabels.client, value: project.client[locale] } : null,
    project.partner ? { label: factLabels.partner, value: project.partner[locale] } : null,
    project.location?.[locale] ? { label: factLabels.location, value: project.location[locale] } : null,
    isBeit ? { label: factLabels.funding, value: locale === 'en' ? 'British Embassy · Phase 3 (Carpentry Workshop): Romanian Embassy' : 'السفارة البريطانية · المرحلة الثالثة (ورشة النجارة): السفارة الرومانية' } : null,
    project.duration ? { label: project.slug === 'modern-business-innovator' ? factLabels.executionDuration : factLabels.duration, value: project.duration[locale] } : null,
    project.bua ? { label: isBeit ? factLabels.bua : project.slug === 'mohamed-ali-palace' || project.slug === 'modern-business-innovator' ? factLabels.area : factLabels.bua, value: project.bua[locale] } : null,
    project.year ? { label: factLabels.year, value: project.year } : null,
    project.startYear ? { label: factLabels.startYear, value: project.startYear } : null,
    project.inProgress ? { label: factLabels.status, value: inProgressLabel[locale] } : null,
  ].filter((fact): fact is { label: string; value: string } => Boolean(fact))
  return <PageFrame><article className="detail-page"><Container>
    <Breadcrumbs items={[{ label: copy.nav.home, href: routePath(locale) }, { label: copy.nav.projects, href: routePath(locale, 'projects') }, { label: project.title[locale] }]} />
    <header className="detail-heading brand-pattern-field brand-pattern-field--intro"><p className="eyebrow">{projectStatusLabel(project, locale)}</p><h1>{project.title[locale]}</h1>{project.location ? <p className="detail-location">{project.location[locale]}</p> : null}{!project.detailsNote && description ? <div className="detail-overview"><p className="eyebrow">{overviewLabel}</p><div className="detail-overview-copy">{description.split('\n\n').map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div></div> : null}</header>
    {isBeit ? <BeitAlRazzazCaseStudy locale={locale} /> : <ProjectGallery project={project} locale={locale} />}
    {project.detailsNote ? <section className="detail-project-note brand-pattern-field brand-pattern-field--metadata" aria-labelledby={`project-details-${project.id}`}><p id={`project-details-${project.id}`} className="eyebrow">{locale === 'en' ? 'Project details' : 'تفاصيل المشروع'}</p><p>{project.detailsNote[locale]}</p></section> : null}
    {project.historicalBackground && !isBeit ? <section className="detail-story"><p className="eyebrow">{locale === 'en' ? 'Historical background' : 'الخلفية التاريخية'}</p><div>{project.historicalBackground[locale].split('\n\n').map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div></section> : null}
    {facts.length ? <dl className="project-facts">{facts.map((fact) => <div key={fact.label}><dt>{fact.label}</dt><dd>{fact.value === project.year ? <bdi dir="ltr">{fact.value}</bdi> : fact.value}</dd></div>)}</dl> : null}
    {project.scope?.[locale]?.length ? <section className="detail-scope brand-pattern-field brand-pattern-field--metadata"><p className="eyebrow">{copy.labels.scope}</p><ul>{project.scope[locale].map((item) => <li key={item}>{item}</li>)}</ul></section> : null}
    <div className="detail-cta">
      {service ? <a className="text-link" href={routePath(locale, 'service-detail', serviceSlug)}>{locale === 'en' ? `Explore ${service.title}` : `استكشف ${service.title}`}</a> : null}
      <WhatsAppAction intent="project" projectTitle={project.title[locale]} className="text-link whatsapp-inline-action">{copy.actions.enquire}</WhatsAppAction>
    </div>
    <section className="related-projects"><p className="eyebrow">{copy.labels.related}</p><div className="portfolio-grid">{related.map((item, index) => <ProjectCard project={item} index={index} key={item.id} />)}</div></section>
  </Container></article></PageFrame>
}

function ProjectGallery({ project, locale }: { project: PortfolioProject; locale: 'en' | 'ar' }) {
  const copy = useCopy()
  const dialog = useRef<HTMLDialogElement>(null)
  const [active, setActive] = useState<number | null>(null)
  const images = project.gallery
  useEffect(() => {
    const node = dialog.current
    if (!node) return
    if (active !== null && !node.open) node.showModal()
    if (active === null && node.open) node.close()
  }, [active])
  useEffect(() => {
    const dismissTransientGallery = () => setActive(null)
    window.addEventListener('pagehide', dismissTransientGallery)
    window.addEventListener('pageshow', dismissTransientGallery)
    return () => {
      window.removeEventListener('pagehide', dismissTransientGallery)
      window.removeEventListener('pageshow', dismissTransientGallery)
    }
  }, [])
  useEffect(() => {
    const image = dialog.current?.querySelector('figure img')
    if (active === null || !image) return
    const motion = gsap.matchMedia()
    motion.add('(prefers-reduced-motion: no-preference)', () => gsap.fromTo(image, { opacity: 0, scale: 1.018, y: 8 }, { opacity: 1, scale: 1, y: 0, duration: .62, ease: 'power3.out', clearProps: 'opacity,transform' }))
    return () => motion.revert()
  }, [active])
  const close = () => setActive(null)
  const step = (direction: number) => setActive((current) => current === null ? null : (current + direction + images.length) % images.length)
  // The lightbox photo is contained in a box about 96vw wide and 75vh tall: on wide screens, and for
  // portrait photos, its height limits it, so it needs far fewer pixels than the full viewport width.
  const lightboxSizes = (image: PortfolioProject['gallery'][number]) => {
    const ratio = (image.width ?? 3) / (image.height ?? 2)
    return `(min-aspect-ratio: ${Math.round(ratio * 78)}/100) ${Math.round(ratio * 75)}vh, 96vw`
  }
  const responsiveSrcSet = (image: PortfolioProject['gallery'][number]) => image.srcSet?.split(', ').map((item) => `${sitePath(item.split(' ')[0])} ${item.split(' ')[1]}`).join(', ')
  const carouselImages: CarouselMedia[] = images.slice(1).map((image, index) => ({
    id: `${project.id}-${index + 1}`,
    src: image.src,
    srcSet: image.srcSet,
    alt: image.alt[locale],
    badge: image.rendering ? (locale === 'en' ? 'Architectural rendering' : 'تصور معماري') : undefined,
    width: image.width,
    height: image.height,
    fit: image.fit,
    position: image.position,
  }))
  if (!project.cover) return <section className="detail-media-placeholder" aria-label={pendingMediaLabel(project, locale)}><div><strong>{project.title[locale]}</strong><span>{pendingMediaLabel(project, locale)}</span></div></section>
  return <>
    <button type="button" className="detail-cover gallery-trigger" onClick={() => setActive(0)} aria-label={`${copy.actions.explore}: ${project.title[locale]}`}>
      <img src={sitePath(project.cover.src)} srcSet={responsiveSrcSet(project.cover)} sizes="100vw" alt={project.cover.alt[locale]} width={project.cover.width ?? 1536} height={project.cover.height ?? 1024} fetchPriority="high" decoding="async" style={{ objectFit: project.cover.fit ?? 'cover', objectPosition: project.cover.position ?? 'center' }} />
      {images.length > 1 ? <span className="gallery-count">{locale === 'en' ? 'View gallery' : 'عرض الصور'} <b>{String(images.length).padStart(2, '0')}</b></span> : null}
    </button>
    {images.length > 1 ? <MediaCarousel images={carouselImages} locale={locale} label={locale === 'en' ? `${project.title.en} project gallery` : `معرض صور مشروع ${project.title.ar}`} className="detail-gallery-carousel" countOffset={1} onSelect={(index) => setActive(index + 1)} /> : null}
    <dialog ref={dialog} className="portfolio-lightbox" aria-label={copy.labels.projects} onClose={close} onClick={(event) => { if (event.target === dialog.current) close() }} onKeyDown={(event) => { if (event.key === 'ArrowRight') { event.preventDefault(); step(1) } if (event.key === 'ArrowLeft') { event.preventDefault(); step(-1) } }}>
      <div className="lightbox-toolbar"><span dir="ltr">{active === null ? '' : `${String(active + 1).padStart(2, '0')} / ${String(images.length).padStart(2, '0')}`}</span><span className="lightbox-progress" aria-hidden="true"><i style={{ transform: `scaleX(${active === null ? 0 : (active + 1) / images.length})` }} /></span><button data-magnetic type="button" onClick={close} aria-label={locale === 'en' ? 'Close gallery' : 'إغلاق المعرض'}>×</button></div>
      {active !== null && images[active] ? <figure><img src={sitePath(images[active].src)} srcSet={responsiveSrcSet(images[active])} sizes={lightboxSizes(images[active])} alt={images[active].alt[locale]} decoding="async" /><figcaption>{images[active].alt[locale]}</figcaption></figure> : null}
      {images.length > 1 ? <div className="lightbox-controls"><button data-magnetic type="button" onClick={() => step(-1)} aria-label={locale === 'en' ? 'Previous image' : 'الصورة السابقة'}>←</button><button data-magnetic type="button" onClick={() => step(1)} aria-label={locale === 'en' ? 'Next image' : 'الصورة التالية'}>→</button></div> : null}
    </dialog>
  </>
}

export function NotFoundPage() {
  const locale = useLocale()
  const copy = useCopy()
  return <PageFrame><section className="editorial-content-page"><Container><EditorialHeader eyebrow="404" title={locale === 'en' ? 'Page not found.' : 'الصفحة غير موجودة.'} /><a data-magnetic className="text-link" href={routePath(locale)}>{copy.nav.home}<span aria-hidden="true">↗</span></a></Container></section></PageFrame>
}

