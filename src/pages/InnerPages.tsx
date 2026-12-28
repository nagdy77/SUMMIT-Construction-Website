import { useEffect, useRef, type ReactNode } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Container } from '../components/ui/Container'
import { FoundersHeading } from '../components/ui/FoundersHeading'
import { Footer } from '../components/layout/Footer'
import { Header } from '../components/layout/Header'
import { useCopy, useHomeCopy, useLocale } from '../content/site'
import { privacyPolicyContent } from '../content/privacy'
import { routePath, sitePath } from '../lib/routes'
import { NotFoundPage } from './NotFoundPage'
import { PortfolioDownload } from '../components/ui/PortfolioDownload'
import { COMPANY_ADDRESS, COMPANY_EMAIL, OFFICE_PHONES, PHONE_HREF, WHATSAPP_DISPLAY_NUMBER } from '../config/contact'
import { WhatsAppAction } from '../components/contact/WhatsAppAction'
import { EnquiryForm } from '../components/contact/EnquiryForm'
import { portfolioProjects, type ProjectCategory } from '../data/portfolio'
import { clientOrganisations, partnerOrganisations } from '../data/organisations'
import { OrganisationCarousel, OrganisationGrid } from '../components/ui/OrganisationCarousel'
import { SpecialPartnerFeature } from '../components/sections/SpecialPartnerFeature'
import { OrganisationStructure } from '../components/sections/OrganisationStructure'

gsap.registerPlugin(ScrollTrigger)

type Locale = 'en' | 'ar'
type Localized = Record<Locale, string>
type EditorialImage = {
  src: string
  srcSet?: string
  alt: Localized
  position?: string
}

function projectEditorialImage(project: string, image: string, fullWidth: number, alt: Localized): EditorialImage {
  const base = `/assets/projects/portfolio/${project}/${image}`
  const compactProjects = new Set(['mohamed-ali-palace', 'new-capital-administrations-district', 'alto', 'lakeview-residence', 'bcbg', 'beit-al-razzaz/northern-side'])
  const compactCandidate = compactProjects.has(project) ? `${base}-480.webp 480w, ` : ''
  return { src: `${base}-${fullWidth}.webp`, srcSet: `${compactCandidate}${base}-720.webp 720w, ${base}-${fullWidth}.webp ${fullWidth}w`, alt, position: 'center' }
}

const images = {
  aboutWide: {
    src: '/assets/projects/featured/real-media/story-wide-wide-1916.webp',
    srcSet: '/assets/projects/featured/real-media/story-wide-wide-960.webp 960w, /assets/projects/featured/real-media/story-wide-wide-1440.webp 1440w, /assets/projects/featured/real-media/story-wide-wide-1916.webp 1916w',
    alt: { en: 'Restored historic architecture from a SUMMIT project', ar: 'عمارة تاريخية مرممة ضمن أحد مشروعات سوميت' },
  },
  aboutPortrait: {
    src: '/assets/projects/featured/real-media/story-portrait-portrait-1122.webp',
    srcSet: '/assets/projects/featured/real-media/story-portrait-portrait-640.webp 640w, /assets/projects/featured/real-media/story-portrait-portrait-960.webp 960w, /assets/projects/featured/real-media/story-portrait-portrait-1122.webp 1122w',
    alt: { en: 'Architectural detail documented at a SUMMIT project', ar: 'تفصيل معماري موثق في أحد مشروعات سوميت' },
  },
  construction: projectEditorialImage('new-capital-administrations-district', '01', 1312, {
    en: 'Administrative building under construction in the New Capital Administrations District',
    ar: 'مبنى إداري قيد الإنشاء في حي الوزارات بالعاصمة الإدارية الجديدة',
  }),
  constructionWide: projectEditorialImage('oriana-cairo-festival-city', '02', 1568, {
    en: 'Completed villa exterior at Oriana Cairo Festival City',
    ar: 'واجهة فيلا مكتملة في أوريانا كايرو فستيفال سيتي',
  }),
  restoration: projectEditorialImage('mohamed-ali-palace', '01', 1202, {
    en: 'Restored interior at Mohamed Ali Palace',
    ar: 'قاعة داخلية مرممة في قصر محمد علي',
  }),
  restorationWide: projectEditorialImage('beit-al-razzaz/northern-side', '01', 1203, {
    en: 'Restored courtyard and historic façades at Beit Al Razzaz',
    ar: 'الفناء والواجهات التاريخية المرممة في بيت الرزاز',
  }),
  renovation: projectEditorialImage('lakeview-residence', '03', 1206, {
    en: 'Finished residential interior at Lakeview Residence',
    ar: 'تشطيبات داخلية سكنية مكتملة في ليك فيو ريزيدنس',
  }),
  renovationWide: projectEditorialImage('lakeview-residence', '01', 1570, {
    en: 'Finished marble kitchen at Lakeview Residence',
    ar: 'مطبخ رخامي مكتمل في ليك فيو ريزيدنس',
  }),
  fitout: projectEditorialImage('bcbg', '01', 1231, {
    en: 'Completed BCBG retail storefront and interior',
    ar: 'واجهة ومتجر بي سي بي جي بعد اكتمال التشطيبات',
  }),
  fitoutDetail: projectEditorialImage('sky-offices', '02', 1424, {
    en: 'Completed glass-partitioned office interior at Sky Offices',
    ar: 'مكاتب داخلية مكتملة بقواطع زجاجية في سكاي أوفيسز',
  }),
  workmanship: {
    src: '/assets/projects/featured/real-media/about-workmanship-portrait-1122.webp',
    srcSet: '/assets/projects/featured/real-media/about-workmanship-portrait-640.webp 640w, /assets/projects/featured/real-media/about-workmanship-portrait-960.webp 960w, /assets/projects/featured/real-media/about-workmanship-portrait-1122.webp 1122w',
    alt: { en: 'SUMMIT worker fitting insulation in a partition wall on site', ar: 'أحد عمال سوميت أثناء تركيب العزل داخل قاطع في الموقع' },
  },
  contact: {
    src: '/assets/projects/featured/real-media/contact-work-wide-1914.webp',
    srcSet: '/assets/projects/featured/real-media/contact-work-wide-960.webp 960w, /assets/projects/featured/real-media/contact-work-wide-1440.webp 1440w, /assets/projects/featured/real-media/contact-work-wide-1914.webp 1914w',
    alt: { en: 'Stone staircase and masonry walls during SUMMIT restoration works', ar: 'سلم حجري وجدران من الحجر أثناء أعمال ترميم تنفذها سوميت' },
  },
} satisfies Record<string, EditorialImage>

const serviceVisuals: Record<string, { primary: EditorialImage; secondary: EditorialImage; number: string }> = {
  restoration: { primary: images.restoration, secondary: images.restorationWide, number: '01' },
  'residential-fit-out': { primary: images.renovation, secondary: images.renovationWide, number: '02' },
  'retail-fit-out': { primary: images.fitout, secondary: images.fitoutDetail, number: '03' },
  construction: { primary: images.construction, secondary: images.constructionWide, number: '04' },
}

const serviceProjectCategories: Record<string, ProjectCategory> = {
  construction: 'Construction',
  restoration: 'Heritage Restoration',
  'residential-fit-out': 'Residential Fit-Out',
  'retail-fit-out': 'Retail Fit-Out',
}

const foundersPresentation = {
  en: {
    eyebrow: 'Leadership',
    portraitAlt: 'Black-and-white portrait of SUMMIT founders Ahmed Elesawy on the left and Mohamed Haron on the right',
    founders: [
      {
        id: 'ahmed',
        name: 'Ahmed Elesawy',
        quote: 'Our passion is to build civilization with the spirit of heritage.',
      },
      {
        id: 'mohamed',
        name: 'Mohamed Haron',
        quote: 'Power without thinking means nothing. At SUMMIT, we care about both strength and intelligence.',
      },
    ],
  },
  ar: {
    eyebrow: 'القيادة',
    portraitAlt: 'صورة بالأبيض والأسود لمؤسسي سوميت، أحمد العيسوي على اليسار ومحمد هارون على اليمين',
    founders: [
      {
        id: 'ahmed',
        name: 'أحمد العيسوي',
        quote: 'شغفنا أن نبني الحضارة بروح التراث.',
      },
      {
        id: 'mohamed',
        name: 'محمد هارون',
        quote: 'القوة بلا تفكير لا تعني شيئًا. وفي سوميت نهتم بالقوة والذكاء معًا.',
      },
    ],
  },
} satisfies Record<Locale, {
  eyebrow: string
  portraitAlt: string
  founders: Array<{ id: 'ahmed' | 'mohamed'; name: string; quote: string }>
}>

function PageFrame({ children }: { children: ReactNode }) {
  const copy = useCopy()
  return <div className="site-shell page-shell flex min-h-screen flex-col bg-[var(--color-page)] text-[var(--color-ink)]"><a className="skip-link" href="#main-content">{copy.actions.skip}</a><Header /><main id="main-content" className="w-full flex-1">{children}</main><Footer /></div>
}

function Breadcrumbs({ items }: { items: Array<{ label: string; href?: string }> }) {
  return <nav aria-label="Breadcrumb" className="breadcrumbs"><ol>{items.map((item, index) => <li key={`${item.label}-${index}`}>{index ? <span aria-hidden="true">/</span> : null}{item.href ? <a href={item.href}>{item.label}</a> : <span aria-current="page">{item.label}</span>}</li>)}</ol></nav>
}

function EditorialImageView({ image, sizes = '100vw', priority = false }: { image: EditorialImage; sizes?: string; priority?: boolean }) {
  const locale = useLocale()
  const srcSet = image.srcSet?.split(', ').map((item) => `${sitePath(item.split(' ')[0])} ${item.split(' ')[1]}`).join(', ')
  return <img src={sitePath(image.src)} srcSet={srcSet} sizes={sizes} alt={image.alt[locale]} loading={priority ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : undefined} decoding="async" style={image.position ? { objectPosition: image.position } : undefined} />
}

function useEditorialMotion<T extends HTMLElement>() {
  const ref = useRef<T>(null)
  useEffect(() => {
    if (!ref.current) return
    const context = gsap.context(() => {
      const media = gsap.matchMedia()
      media.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((node) => {
          if (node.getBoundingClientRect().top < window.innerHeight * .92) return
          gsap.from(node, { y: 38, opacity: 0, duration: .85, ease: 'power3.out', scrollTrigger: { trigger: node, start: 'top 88%', once: true } })
        })
        gsap.utils.toArray<HTMLElement>('[data-image-reveal]').forEach((node) => {
          if (node.getBoundingClientRect().top < window.innerHeight * .92) return
          const image = node.querySelector<HTMLElement>('img')
          const timeline = gsap.timeline({ scrollTrigger: { trigger: node, start: 'top 88%', once: true } })
          timeline.from(node, { autoAlpha: 0, y: 42, duration: 1, ease: 'power3.out', clearProps: 'opacity,visibility,transform' })
          if (image) timeline.from(image, { yPercent: -5, scale: 1.075, duration: 1.15, ease: 'power3.out', clearProps: 'transform' }, 0)
        })
        const foundersStory = ref.current?.querySelector<HTMLElement>('[data-founders-story]')
        if (foundersStory) {
          const eyebrow = foundersStory.querySelector<HTMLElement>('[data-founders-eyebrow]')
          const headingLine = foundersStory.querySelector<HTMLElement>('[data-founders-heading-line]')
          const headingParts = [...foundersStory.querySelectorAll<HTMLElement>('[data-founders-heading-part]')]
          const imageFrame = foundersStory.querySelector<HTMLElement>('[data-founders-image]')
          const image = imageFrame?.querySelector<HTMLElement>('img')
          const quotes = [...foundersStory.querySelectorAll<HTMLElement>('[data-founder-quote]')]
          const timeline = gsap.timeline({ scrollTrigger: { trigger: foundersStory, start: 'top 78%', once: true } })
          if (eyebrow) timeline.from(eyebrow, { y: 12, autoAlpha: 0, duration: .55, ease: 'power3.out', clearProps: 'opacity,visibility,transform' })
          if (headingLine) timeline.from(headingLine, { scaleX: 0, duration: .7, ease: 'power3.inOut', clearProps: 'transform' }, '-=.25')
          if (headingParts.length) timeline.from(headingParts, { yPercent: 82, autoAlpha: 0, duration: .86, stagger: .11, ease: 'power4.out', clearProps: 'opacity,visibility,transform' }, '-=.36')
          if (imageFrame) timeline.from(imageFrame, { y: 30, autoAlpha: 0, clipPath: 'inset(8% 0 8% 0 round var(--radius-media))', duration: 1.12, ease: 'power3.out', clearProps: 'clip-path,opacity,visibility,transform' }, '-=.18')
          if (image) timeline.from(image, { scale: 1.045, duration: 1.45, ease: 'power3.out', clearProps: 'transform' }, '<')
          if (quotes.length) timeline.from(quotes, { y: 24, autoAlpha: 0, duration: .82, stagger: .16, ease: 'power3.out', clearProps: 'opacity,visibility,transform' }, '-=.42')
        }
        gsap.utils.toArray<HTMLElement>('[data-parallax]').forEach((node) => gsap.fromTo(node, { yPercent: -4 }, { yPercent: 4, ease: 'none', scrollTrigger: { trigger: node.parentElement, start: 'top bottom', end: 'bottom top', scrub: .65 } }))
      })
      return () => media.revert()
    }, ref)
    return () => context.revert()
  }, [])
  return ref
}

export function AboutPage() {
  const locale = useLocale()
  const copy = useCopy()
  const root = useEditorialMotion<HTMLElement>()
  const isEnglish = locale === 'en'
  const founders = foundersPresentation[locale]
  const facts = isEnglish
    ? [{ label: 'Established', value: '2018' }, { label: 'Founders', value: 'Ahmed Elesawy & Mohamed Haron' }, { label: 'Origin', value: 'Egypt' }]
    : [{ label: 'التأسيس', value: '2018' }, { label: 'المؤسسون', value: 'أحمد العيسوي ومحمد هارون' }, { label: 'الموطن', value: 'مصر' }]
  const principles = isEnglish
    ? [
      { label: 'Vision', title: 'Build the future with the spirit of heritage.', body: 'To be recognised for innovative, sustainable and high-quality construction.' },
      { label: 'Mission', title: 'Construction and restoration with lasting value.', body: 'Superior construction and restoration services across residential, commercial and industrial sectors.' },
      { label: 'Values', title: 'Quality through considered execution.', body: 'Sustainability · Innovation · Quality · Commitment · Collaboration · Excellence' },
    ]
    : [
      { label: 'الرؤية', title: 'نبني المستقبل بروح التراث.', body: 'أن نُعرف بأعمال إنشائية مبتكرة ومستدامة وعالية الجودة.' },
      { label: 'المهمة', title: 'الإنشاء والترميم بقيمة تدوم.', body: 'تقديم خدمات إنشائية وترميم متميزة للقطاعات السكنية والتجارية والصناعية.' },
      { label: 'القيم', title: 'الجودة من خلال التنفيذ المدروس.', body: 'الاستدامة · الابتكار · الجودة · الالتزام · التعاون · التميز' },
    ]
  // Condensed from "Why choose us" in the company profile; no claims beyond it.
  const commitments = isEnglish
    ? [
      { label: 'Safety', title: 'A secure, compliant site.', body: 'Safety protocols that protect our workforce and your investment, in line with regulatory requirements.' },
      { label: 'Quality', title: 'Detail, materials and method.', body: 'Close attention to detail, premium materials and best practice, for durable and well-finished results.' },
      { label: 'Delivery', title: 'On time and within budget.', body: 'Project management focused on meeting the agreed deadline and budget.' },
    ]
    : [
      { label: 'السلامة', title: 'موقع آمن وملتزم بالاشتراطات.', body: 'إجراءات سلامة تحمي فريق العمل واستثمارك، وفق المتطلبات التنظيمية.' },
      { label: 'الجودة', title: 'التفاصيل والخامات وأسلوب التنفيذ.', body: 'عناية بالتفاصيل وخامات عالية الجودة وأفضل الممارسات، لنتائج متينة ومتقنة.' },
      { label: 'التسليم', title: 'في الموعد وضمن الميزانية.', body: 'إدارة للمشروع تركز على الالتزام بالموعد والميزانية المتفق عليهما.' },
    ]
  return <PageFrame><article ref={root} className="inner-page about-editorial"><Container>
    <section className="founders-story" aria-labelledby="founders-heading" data-founders-story>
      <header className="founders-heading">
        <p className="eyebrow" data-founders-eyebrow>{founders.eyebrow}</p>
        <FoundersHeading locale={locale} id="founders-heading" level={1} />
      </header>
      <div className="founders-stage">
        <figure className="founders-image" data-founders-image>
          <img
            src={sitePath('/assets/about/founders/founders-1448.webp')}
            srcSet={`${sitePath('/assets/about/founders/founders-480.webp')} 480w, ${sitePath('/assets/about/founders/founders-720.webp')} 720w, ${sitePath('/assets/about/founders/founders-960.webp')} 960w, ${sitePath('/assets/about/founders/founders-1448.webp')} 1448w`}
            sizes="(max-width: 1100px) calc(100vw - (2 * var(--page-gutter))), 48vw"
            alt={founders.portraitAlt}
            width="1448"
            height="1086"
            loading="eager"
            fetchPriority="high"
            decoding="async"
          />
        </figure>
        {founders.founders.map((founder) => (
          <article className={`founder-quote founder-quote--${founder.id}`} data-founder-quote key={founder.id}>
            <span className="founder-quotation-mark" aria-hidden="true">“</span>
            <span className="founder-accent-line" data-founder-line aria-hidden="true" />
            <h2 data-founder-name>{founder.name}</h2>
            <blockquote data-founder-copy><p>{founder.quote}</p></blockquote>
          </article>
        ))}
      </div>
    </section>
    <OrganisationStructure locale={locale} />
    <header className="inner-hero about-hero">
      <div className="inner-hero-copy brand-pattern-field brand-pattern-field--panel"><p className="eyebrow">{copy.pages.about.eyebrow}</p><h2>{copy.pages.about.title}</h2><p>{copy.pages.about.body}</p></div>
      <figure className="inner-hero-media" data-image-reveal><EditorialImageView image={images.aboutWide} sizes="(max-width: 1100px) 100vw, 58vw" /></figure>
    </header>
    <dl className="company-facts" data-reveal>{facts.map((fact) => <div key={fact.label}><dt>{fact.label}</dt><dd>{fact.value}</dd></div>)}</dl>
    <section className="editorial-photo-strip" aria-label={isEnglish ? 'SUMMIT project workmanship' : 'أعمال من مشروعات سوميت'}>
      <figure className="editorial-photo-strip__portrait" data-image-reveal><EditorialImageView image={images.workmanship} sizes="(max-width: 760px) 72vw, 34vw" /><figcaption><span>01</span>{isEnglish ? 'Insulation being fitted in a partition wall' : 'تركيب العزل داخل أحد القواطع'}</figcaption></figure>
      <figure className="editorial-photo-strip__wide" data-image-reveal><div data-parallax><EditorialImageView image={images.restorationWide} sizes="(max-width: 760px) 100vw, 58vw" /></div><figcaption><span>02</span>{isEnglish ? 'Restored courtyard at Beit Al-Razzaz, Cairo' : 'الفناء المرمم في بيت الرزاز بالقاهرة'}</figcaption></figure>
    </section>
    <section className="principles" aria-label={isEnglish ? 'Vision, mission and values' : 'الرؤية والمهمة والقيم'}>
      {principles.map((item, index) => <article key={item.label} data-reveal><span>0{index + 1}</span><p className="eyebrow">{item.label}</p><h2>{item.title}</h2><p>{item.body}</p></article>)}
    </section>
    <section className="principles principles--commitments" aria-label={isEnglish ? 'Safety and quality' : 'السلامة والجودة'}>
      {commitments.map((item, index) => <article key={item.label} data-reveal><span>0{index + 1}</span><p className="eyebrow">{item.label}</p><h2>{item.title}</h2><p>{item.body}</p></article>)}
    </section>
    <InnerCta title={isEnglish ? 'See the work behind the story.' : 'شاهد الأعمال وراء الحكاية.'} href={routePath(locale, 'projects')} label={copy.nav.projects} />
    <PortfolioDownload className="portfolio-download--after-cta" />
  </Container></article></PageFrame>
}

export function ServicesPage() {
  const locale = useLocale()
  const copy = useCopy()
  const home = useHomeCopy()
  const root = useEditorialMotion<HTMLElement>()
  return <PageFrame><section ref={root} className="inner-page services-editorial"><Container>
    <header className="services-index-heading brand-pattern-field brand-pattern-field--intro"><p className="eyebrow">{copy.pages.services.eyebrow}</p><h1>{copy.pages.services.title}</h1><p>{copy.pages.services.body}</p></header>
    <section className="formal-disciplines" aria-labelledby="formal-disciplines-title">
      <div className="formal-disciplines-heading" data-reveal><p className="eyebrow">{locale === 'en' ? 'Main services' : 'الخدمات الرئيسية'}</p><h2 id="formal-disciplines-title">{locale === 'en' ? 'Four connected disciplines' : 'أربعة تخصصات مترابطة'}</h2></div>
      <div className="formal-disciplines-grid">{home.services.cards.map((discipline, index) => <article key={discipline.name} data-reveal><span>0{index + 1}</span><h3>{discipline.name}</h3><p>{discipline.description}</p></article>)}</div>
    </section>
    <figure className="editorial-panorama" data-image-reveal><div data-parallax><EditorialImageView image={images.constructionWide} sizes="100vw" /></div><figcaption><span dir="ltr">01 / 04</span>{locale === 'en' ? 'Oriana Villas, Cairo Festival City: external finishing for 12 villas' : 'فلل أوريانا، كايرو فيستيفال سيتي: التشطيبات الخارجية لعدد 12 فيلا'}</figcaption></figure>
    <div className="service-landing-label" data-reveal><p className="eyebrow">{locale === 'en' ? 'Our services in detail' : 'خدماتنا بالتفصيل'}</p><p>{locale === 'en' ? 'See the scope of each service and the projects we have delivered.' : 'تعرّف على نطاق كل خدمة والمشروعات التي نفذناها.'}</p></div>
    <div className="services-index-list">{copy.serviceDetails.map((service) => {
      const visual = serviceVisuals[service.slug]
      return <a className={`service-index-row service-index-row--${service.slug}`} key={service.slug} href={routePath(locale, 'service-detail', service.slug)} data-reveal>
        <span className="service-index-number">{visual.number}</span>
        <div><h2>{service.title}</h2><p>{service.desc}</p></div>
        <figure data-image-reveal><EditorialImageView image={visual.primary} sizes="(max-width: 760px) 100vw, 30vw" /></figure>
        <span className="service-index-arrow" aria-hidden="true">↗</span>
      </a>
    })}</div>
    <InnerCta title={locale === 'en' ? 'A considered response to every brief.' : 'استجابة مدروسة لكل مشروع.'} href={routePath(locale, 'contact')} label={copy.actions.enquire} />
  </Container></section></PageFrame>
}

export function ServiceDetailPage({ slug }: { slug?: string }) {
  const locale = useLocale()
  const copy = useCopy()
  const root = useEditorialMotion<HTMLElement>()
  const index = copy.serviceDetails.findIndex((item) => item.slug === slug)
  const service = copy.serviceDetails[index]
  if (!service || !slug) return <NotFoundPage />
  const visual = serviceVisuals[slug]
  const next = copy.serviceDetails[(index + 1) % copy.serviceDetails.length]
  const composition = slug === 'restoration' ? 'wide' : slug === 'residential-fit-out' ? 'offset' : slug === 'retail-fit-out' ? 'mosaic' : 'split'
  const relatedProjects = portfolioProjects
    .filter((project) => project.state === 'published' && project.category === serviceProjectCategories[slug] && (locale === 'en' || project.hasApprovedArabic))
    .slice(0, 3)
  return <PageFrame><article ref={root} className={`inner-page service-detail service-detail--${composition}`}><Container>
    <Breadcrumbs items={[{ label: copy.nav.home, href: routePath(locale) }, { label: copy.nav.services, href: routePath(locale, 'services') }, { label: service.title }]} />
    <header className="service-detail-hero">
      <div className="brand-pattern-field brand-pattern-field--panel"><p className="eyebrow">{visual.number} · {copy.pages.services.eyebrow}</p><h1>{service.title}<span className="sr-only">{locale === 'en' ? ' in Egypt — SUMMIT Construction' : ' في مصر — سوميت للإنشاءات'}</span></h1><p>{service.desc}</p></div>
      <figure><EditorialImageView image={visual.primary} priority /></figure>
    </header>
    <section className="service-detail-body">
      <div data-reveal><p className="eyebrow">{copy.labels.scope}</p><ol>{service.scope.map((item, scopeIndex) => <li key={item}><span>{String(scopeIndex + 1).padStart(2, '0')}</span>{item}</li>)}</ol></div>
      <figure data-image-reveal><div data-parallax><EditorialImageView image={visual.secondary} sizes="(max-width: 760px) 100vw, 50vw" /></div></figure>
    </section>
    <nav className="service-next" aria-label={locale === 'en' ? 'Service navigation' : 'التنقل بين الخدمات'} data-reveal>
      <span>{locale === 'en' ? 'Next service' : 'الخدمة التالية'}</span><a data-magnetic href={routePath(locale, 'service-detail', next.slug)}>{next.title}<b aria-hidden="true">↗</b></a>
    </nav>
    <nav className="service-project-links" aria-label={locale === 'en' ? 'Related projects' : 'المشروعات ذات الصلة'} data-reveal>
      <span>{locale === 'en' ? 'Related projects' : 'مشروعات ذات صلة'}</span>
      <div>{relatedProjects.length
        ? relatedProjects.map((project) => <a href={routePath(locale, 'project-detail', project.slug)} key={project.slug}>{project.title[locale]}</a>)
        : <a href={routePath(locale, 'projects')}>{locale === 'en' ? 'Explore all projects' : 'استكشف جميع المشروعات'}</a>}
      </div>
    </nav>
    <InnerCta title={locale === 'en' ? 'Discuss this service with SUMMIT.' : 'ناقش هذه الخدمة مع سوميت.'} href={`${routePath(locale, 'contact')}?interest=${encodeURIComponent(slug)}`} label={copy.actions.enquire} />
  </Container></article></PageFrame>
}

/** Clients named on the project pages whose logos are not in the carousel. */
const clientsWithoutLogo = ['beit-al-razzaz', 'bcbg', 'voda', 'sky-offices', 'down-town-1', 'modern-business-innovator']

export function ClientsPage() {
  const locale = useLocale()
  const copy = useCopy()
  const root = useEditorialMotion<HTMLElement>()

  return <PageFrame><section ref={root} className="inner-page clients-editorial"><Container>
    <header className="clients-heading brand-pattern-field brand-pattern-field--intro"><p className="eyebrow">{copy.pages.clients.eyebrow}</p><h1>{copy.pages.clients.title}</h1><p>{copy.pages.clients.body}</p></header>
    <div className="client-logo-groups">
      <section className="client-logo-group" aria-labelledby="clients-category-heading" data-reveal>
        <header className="client-logo-group-heading">
          <h2 id="clients-category-heading">{locale === 'en' ? 'Clients' : 'العملاء'}</h2>
          <p>{locale === 'en' ? 'Organisations that have appointed SUMMIT to carry out their works.' : 'جهات أسندت إلى سوميت تنفيذ أعمالها.'}</p>
        </header>
        <OrganisationCarousel
          organisations={clientOrganisations}
          locale={locale}
          label={locale === 'en' ? 'SUMMIT client logos' : 'شعارات عملاء سوميت'}
          variant="clients"
        />
        <p className="client-names"><span>{locale === 'en' ? 'Also' : 'ومن عملائنا أيضًا'}</span>{clientsWithoutLogo.map((slug) => portfolioProjects.find((project) => project.slug === slug)?.client?.[locale]).filter(Boolean).map((name) => <bdi key={name}>{name}</bdi>)}</p>
      </section>
      <section className="client-logo-group" aria-labelledby="partners-category-heading" data-reveal>
        <header className="client-logo-group-heading">
          <h2 id="partners-category-heading">{locale === 'en' ? 'Partners' : 'الشركاء'}</h2>
          <p>{locale === 'en' ? 'Companies that work alongside SUMMIT to deliver projects.' : 'شركات تعمل إلى جانب سوميت في تنفيذ المشروعات.'}</p>
        </header>
        <div className="partner-showcase">
          <SpecialPartnerFeature locale={locale} placement="page" />
          <OrganisationGrid organisations={partnerOrganisations} locale={locale} />
        </div>
      </section>
    </div>
    <InnerCta title={locale === 'en' ? 'Explore selected SUMMIT projects.' : 'استكشف مشروعات مختارة لسوميت.'} href={routePath(locale, 'projects')} label={copy.nav.projects} />
  </Container></section></PageFrame>
}

export function ContactPage() {
  const locale = useLocale()
  const copy = useCopy()
  const root = useEditorialMotion<HTMLElement>()
  return <PageFrame><section ref={root} className="inner-page contact-editorial"><Container>
    <div className="contact-layout">
      <header className="brand-pattern-field brand-pattern-field--panel"><p className="eyebrow">{copy.pages.contact.eyebrow}</p><h1>{copy.pages.contact.title}</h1><p>{copy.pages.contact.body}</p></header>
      <section className="contact-action-panel brand-pattern-field brand-pattern-field--metadata" aria-label={locale === 'en' ? 'Direct contact options' : 'خيارات التواصل المباشر'} data-reveal>
        <p className="eyebrow">{locale === 'en' ? 'Direct contact' : 'تواصل مباشر'}</p>
        <h2>{locale === 'en' ? 'Start with WhatsApp.' : 'ابدأ عبر واتساب.'}</h2>
        <p>{locale === 'en' ? 'A direct line to the SUMMIT team for project requirements and quotation requests.' : 'تواصل مباشر مع فريق سوميت لمناقشة متطلبات المشروع وطلبات عروض الأسعار.'}</p>
        <WhatsAppAction intent="general" showStatus className="whatsapp-primary-action">{locale === 'en' ? 'Contact Us on WhatsApp' : 'تواصل معنا عبر واتساب'}</WhatsAppAction>
        <a className="contact-whatsapp-number" dir="ltr" href={PHONE_HREF}>{WHATSAPP_DISPLAY_NUMBER}</a>
        <div className="contact-email-option">
          <span>{locale === 'en' ? 'Phone' : 'الهاتف'}</span>
          <p className="contact-phones">{OFFICE_PHONES.map((phone) => <a key={phone.href} dir="ltr" href={phone.href}>{phone.display}</a>)}</p>
        </div>
        <div className="contact-email-option">
          <span>{locale === 'en' ? 'Email' : 'البريد الإلكتروني'}</span>
          <a data-magnetic className="contact-direct" href={`mailto:${COMPANY_EMAIL}`}>{COMPANY_EMAIL} <span aria-hidden="true">↗</span></a>
        </div>
        <div className="contact-email-option">
          <span>{locale === 'en' ? 'Office' : 'المكتب'}</span>
          <address className="contact-address">{COMPANY_ADDRESS[locale]}</address>
        </div>
      </section>
    </div>
    <EnquiryForm />
    <figure className="contact-photo-band" data-image-reveal><div data-parallax><EditorialImageView image={images.contact} sizes="100vw" /></div><figcaption><span>SUMMIT / 01</span>{locale === 'en' ? 'Stone staircase and masonry during restoration works' : 'سلم حجري وجدران حجرية أثناء أعمال الترميم'}</figcaption></figure>
  </Container></section></PageFrame>
}

export function PrivacyPage() {
  const locale = useLocale()
  const policy = privacyPolicyContent[locale]
  const root = useEditorialMotion<HTMLElement>()
  return (
    <PageFrame>
      <section ref={root} className="inner-page privacy-editorial">
        <Container>
          <header className="privacy-header brand-pattern-field brand-pattern-field--panel">
            <div data-reveal>
              <p className="eyebrow">{policy.eyebrow}</p>
              <h1>{policy.title}</h1>
            </div>
            <div className="privacy-header-copy" data-reveal>
              <p>{policy.introduction}</p>
              <dl className="privacy-meta">
                <div><dt>{policy.updatedLabel}</dt><dd>{policy.updated}</dd></div>
              </dl>
            </div>
          </header>

          <div className="privacy-document">
            <nav className="privacy-contents" aria-label={policy.contentsLabel}>
              <p>{policy.contentsLabel}</p>
              <ol>
                {policy.sections.map((section, index) => (
                  <li key={section.id}>
                    <a href={`#${section.id}`}><span>{String(index + 1).padStart(2, '0')}</span>{section.title}</a>
                  </li>
                ))}
              </ol>
            </nav>

            <article className="privacy-sections">
              {policy.sections.map((section, index) => (
                <section id={section.id} className="privacy-section" data-reveal key={section.id}>
                  <span aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                  <div>
                    <h2>{section.title}</h2>
                    {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                    {section.id === 'contact-information' ? (
                      <address className="privacy-contact">
                        <p>{policy.emailPrompt}</p>
                        <a href={`mailto:${COMPANY_EMAIL}`}>{COMPANY_EMAIL}</a>
                      </address>
                    ) : null}
                  </div>
                </section>
              ))}
            </article>
          </div>
        </Container>
      </section>
    </PageFrame>
  )
}

function InnerCta({ title, href, label }: { title: string; href: string; label: string }) {
  return <aside className="inner-cta" data-reveal><h2>{title}</h2><a data-magnetic className="text-link" href={href}>{label}<span aria-hidden="true">↗</span></a></aside>
}
