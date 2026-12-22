import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Container } from '../ui/Container'
import { assetSrcSet, assetUrl } from '../../lib/assets'
import { SectionHeading } from '../ui/SectionHeading'
import { Icon, type IconName } from '../ui/Icon'
import { useHomeCopy, useLocale } from '../../content/site'
import { routePath } from '../../lib/routes'

gsap.registerPlugin(ScrollTrigger)

type Service = {
  slug: 'restoration' | 'residential-fit-out' | 'retail-fit-out' | 'construction'
  icon: IconName
  /** Line drawing shared with the category cards on the Projects page. */
  drawing: string
  /** Part of the drawing kept in view when the card is narrower than it. */
  drawingPosition: string
  /** Grey behind the drawing, matched so its edges do not show. */
  ground: string
  width: number
  height: number
}

const services: Service[] = [
  {
    slug: 'restoration',
    icon: 'restoration',
    drawing: '/assets/projects/categories/optimized/heritage-restoration',
    drawingPosition: 'object-center',
    ground: '#6f6e70',
    width: 1400,
    height: 961,
  },
  {
    slug: 'residential-fit-out',
    icon: 'renovation',
    drawing: '/assets/projects/categories/optimized/residential-fit-out',
    drawingPosition: 'object-right',
    ground: '#717173',
    width: 1400,
    height: 713,
  },
  {
    slug: 'retail-fit-out',
    icon: 'renovation',
    drawing: '/assets/projects/categories/optimized/retail-fit-out',
    drawingPosition: 'object-center',
    ground: '#787879',
    width: 1400,
    height: 853,
  },
  {
    slug: 'construction',
    icon: 'construction',
    drawing: '/assets/projects/categories/optimized/construction',
    drawingPosition: 'object-center',
    ground: '#717175',
    width: 1400,
    height: 711,
  },
]

export function Services() {
  const copy = useHomeCopy().services
  const locale = useLocale()
  const sectionRef = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const media = gsap.matchMedia()

    media.add('(prefers-reduced-motion: no-preference)', () => {
      const intro = section.querySelector<HTMLElement>('[data-services-intro]')
      const panels = gsap.utils.toArray<HTMLElement>('[data-service-panel]', section)

      if (intro) {
        const introItems = intro.querySelectorAll<HTMLElement>('header > p, header > div > *')
        gsap.from(introItems, {
          autoAlpha: 0,
          y: 38,
          duration: 0.95,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: intro,
            start: 'top 78%',
          },
        })
      }

      panels.forEach((panel, index) => {
        const reveal = panel.querySelector<HTMLElement>('[data-service-reveal]')
        const imageMotion = panel.querySelector<HTMLElement>('[data-service-image-motion]')
        const copy = panel.querySelectorAll<HTMLElement>('[data-service-copy]')

        if (!reveal || !imageMotion) return

        gsap
          .timeline({
            delay: index * 0.08,
            scrollTrigger: {
              trigger: panel,
              start: 'top 84%',
            },
          })
          .from(reveal, { yPercent: 101, duration: 1.2, ease: 'power4.inOut' })
          .from(imageMotion, { yPercent: -101, scale: 1.1, duration: 1.2, ease: 'power4.inOut' }, 0)
          .from(copy, { autoAlpha: 0, y: 24, duration: 0.7, stagger: 0.08, ease: 'power3.out' }, 0.5)
      })

    })

    return () => media.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      id="services"
      aria-label="Services"
      className="services-section relative overflow-hidden bg-[var(--color-panel)] py-section-lg text-[var(--color-ink)]"
    >
      <div className="absolute left-[var(--page-gutter)] top-0 hidden h-full w-px bg-white/5 lg:block" aria-hidden="true" />

      <Container>
        <div data-services-intro>
          <SectionHeading
            eyebrow={copy.eyebrow}
            title={copy.title}
            description={copy.description}
            tone="light"
          />
        </div>

        <div className="home-services-grid mt-12 pb-8 sm:mt-16 lg:mt-20 lg:pb-12">
          {services.map((service, index) => (
            <article
              key={service.slug}
              data-service-panel
              className="home-service-card group"
            >
              <a href={routePath(locale, 'service-detail', service.slug)} className="home-service-card__link" aria-label={copy.cards[index].name}>
              <div className="absolute inset-0 overflow-hidden home-service-card__drawing" style={{ backgroundColor: service.ground }} aria-hidden="true">
                <div data-service-reveal className="size-full">
                  <div data-service-image-motion className="size-full">
                    <img
                      src={assetUrl(`${service.drawing}-1400.webp`)}
                      srcSet={assetSrcSet(`${service.drawing}-720.webp 720w, ${service.drawing}-1400.webp 1400w`)}
                      sizes="(max-width: 1199px) 66vw, 34vw"
                      width={service.width}
                      height={service.height}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      className={`home-service-card__drawing-image transition-transform duration-700 ease-summit group-hover:scale-[1.055] ${service.drawingPosition}`}
                    />
                  </div>
                </div>
              </div>

              <div className="absolute inset-0 bg-gradient-to-t from-summit-black via-summit-black/30 to-summit-black/5 transition-colors duration-700 group-hover:via-summit-black/20" />
              <div className="absolute inset-0 border border-white/15 transition-colors duration-500 group-hover:border-summit-gold/70" />
              <div className="absolute inset-y-0 left-0 w-px origin-bottom scale-y-0 bg-summit-gold transition-transform duration-700 ease-summit group-hover:scale-y-100" aria-hidden="true" />

              <div className="service-brand-mark home-service-card__brand" aria-hidden="true">
                <img
                  src={assetUrl('/assets/brand/summit-mountain-symbol-160.webp')}
                  srcSet={`${assetUrl('/assets/brand/summit-mountain-symbol-160.webp')} 160w, ${assetUrl('/assets/brand/summit-mountain-symbol-320.webp')} 320w`}
                  sizes="(max-width: 1199px) 7vw, 84px"
                  width="160"
                  height="129"
                  alt=""
                  loading="lazy"
                  decoding="async"
                />
              </div>

              <div className="home-service-card__content">
                <span data-service-copy className="home-service-card__index"><Icon name={service.icon} size={20} />0{index + 1}</span>

                <div>
                  <p data-service-copy className="home-service-card__label">{copy.formal}</p>
                  <h3 data-service-copy className="home-service-card__title">
                    {copy.cards[index].name}
                  </h3>
                  <p data-service-copy className="home-service-card__description">
                    {copy.cards[index].description}
                  </p>
                  <p data-service-copy className="home-service-card__scope">
                    {copy.cards[index].scope}
                  </p>
                </div>
              </div>
              </a>
            </article>
          ))}
        </div>
      </Container>
    </section>
  )
}
