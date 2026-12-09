import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Container } from '../ui/Container'
import { FoundersHeading } from '../ui/FoundersHeading'
import { assetSrcSet, assetUrl } from '../../lib/assets'
import { useHomeCopy, useLocale } from '../../content/site'

gsap.registerPlugin(ScrollTrigger)

export function AboutPreview() {
  const locale = useLocale()
  const copy = useHomeCopy().about
  const foundersPortraitAlt = locale === 'en'
    ? 'Ahmed Elesawy, left, and Mohamed Haron, right, founders of SUMMIT Construction'
    : 'أحمد العيسوي، يسارًا، ومحمد هارون، يمينًا، مؤسسا شركة سوميت للإنشاءات'
  const facts = locale === 'en'
    ? [{ label: 'Established', value: '2018' }, { label: 'Founders', value: 'Ahmed Elesawy & Mohamed Haron' }, { label: 'Origin', value: 'Egypt' }]
    : [{ label: 'التأسيس', value: '2018' }, { label: 'المؤسسون', value: 'أحمد العيسوي ومحمد هارون' }, { label: 'الموطن', value: 'مصر' }]
  const sectionRef = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const media = gsap.matchMedia()

    media.add('(prefers-reduced-motion: no-preference)', () => {
      const copy = gsap.utils.toArray<HTMLElement>('[data-about-copy]', section)
      const imageReveal = section.querySelector<HTMLElement>('[data-about-reveal]')
      const imageMotion = section.querySelector<HTMLElement>('[data-about-image-motion]')
      const geometry = section.querySelector<HTMLElement>('[data-about-geometry]')
      const facts = gsap.utils.toArray<HTMLElement>('[data-about-fact]', section)
      const foundersHeading = section.querySelector<HTMLElement>('[data-founders-heading]')
      const foundersHeadingLine = foundersHeading?.querySelector<HTMLElement>('[data-founders-heading-line]')
      const foundersHeadingParts = foundersHeading ? [...foundersHeading.querySelectorAll<HTMLElement>('[data-founders-heading-part]')] : []

      gsap.from(copy, {
        autoAlpha: 0,
        y: 42,
        duration: 1,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 72%',
          once: true,
        },
      })

      if (imageReveal && imageMotion) {
        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: foundersHeading ?? imageReveal,
            start: 'top 84%',
            once: true,
          },
        })
        if (foundersHeadingLine) timeline.from(foundersHeadingLine, { scaleX: 0, duration: .68, ease: 'power3.inOut', clearProps: 'transform' })
        if (foundersHeadingParts.length) timeline.from(foundersHeadingParts, { yPercent: 78, autoAlpha: 0, duration: .82, stagger: .11, ease: 'power4.out', clearProps: 'opacity,visibility,transform' }, '-=.32')
        timeline.from(imageReveal, { y: 28, autoAlpha: 0, clipPath: 'inset(7% 0 7% 0)', duration: 1.08, ease: 'power3.out', clearProps: 'clip-path,opacity,visibility,transform' }, '-=.16')
        timeline.from(imageMotion, { scale: 1.045, duration: 1.42, ease: 'power3.out', clearProps: 'transform' }, '<')
        if (geometry) timeline.from(geometry, { autoAlpha: 0, scale: 0.94, y: 10, duration: .82, ease: 'power3.out', clearProps: 'opacity,visibility,transform' }, '<.35')
      }

      gsap.from(facts, {
        autoAlpha: 0,
        y: 24,
        duration: 0.75,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: facts[0],
          start: 'top 88%',
          once: true,
        },
      })
    })

    return () => media.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      id="about"
      aria-label={locale === 'en' ? 'About SUMMIT Construction' : 'عن شركة سوميت للإنشاءات'}
      className="about-section relative overflow-hidden bg-[var(--color-page)] py-section-lg text-[var(--color-ink)]"
    >
      <div className="absolute right-0 top-0 hidden h-full w-px bg-summit-line lg:block" aria-hidden="true" />

      <Container>
        <header className="brand-pattern-field brand-pattern-field--intro grid gap-8 lg:grid-cols-12 lg:gap-6">
          <div data-about-copy className="lg:col-span-3">
            <p className="flex items-center gap-3 font-body text-[0.6875rem] font-bold uppercase tracking-[0.2em] text-summit-gold">
              <span className="h-px w-8 bg-summit-gold" aria-hidden="true" />
              {copy.eyebrow}
            </p>
          </div>

          <h2
            data-about-copy
            className="max-w-[13ch] font-display text-[clamp(2.6rem,6.8vw,6.9rem)] font-medium leading-[0.98] tracking-[-0.055em] text-[var(--color-ink)] lg:col-span-9"
          >
            {copy.title[0]}
            <span className="editorial-accent block text-[var(--color-accent)]">{copy.title[1]}</span>
            <span className="block">{copy.title[2]}</span>
          </h2>
        </header>

        <div className="about-executive-grid mt-16 grid gap-14 sm:mt-20 lg:mt-28 lg:grid-cols-12 lg:gap-x-10 xl:gap-x-14">
          <div className="about-executive-visual relative lg:col-span-7">
            <FoundersHeading locale={locale} className="founders-editorial-heading--home" />
            <div className="absolute -left-4 top-32 hidden h-[64%] w-px bg-summit-gold lg:block" aria-hidden="true" />
            <div className="absolute -left-4 top-32 hidden h-px w-20 bg-summit-gold lg:block" aria-hidden="true" />

            <div className="about-executive-frame overflow-hidden">
              <div data-about-reveal className="h-full w-full">
                <div data-about-image-motion className="h-full w-full">
                  <img
                    src={assetUrl('/assets/about/founders/founders-1448.webp')}
                    srcSet={assetSrcSet('/assets/about/founders/founders-480.webp 480w, /assets/about/founders/founders-720.webp 720w, /assets/about/founders/founders-960.webp 960w, /assets/about/founders/founders-1448.webp 1448w')}
                    sizes="(max-width: 767px) calc(100vw - 2.5rem), (max-width: 1279px) 58vw, 720px"
                    width="1448"
                    height="1086"
                    alt={foundersPortraitAlt}
                    loading="lazy"
                    decoding="async"
                    className="about-executive-photo"
                  />
                </div>
              </div>
            </div>

            <div
              data-about-geometry
              className="about-executive-mark"
              aria-hidden="true"
            >
              <img
                src={assetUrl('/assets/brand/summit-mountain-symbol-320.webp')}
                srcSet={`${assetUrl('/assets/brand/summit-mountain-symbol-96.webp')} 96w, ${assetUrl('/assets/brand/summit-mountain-symbol-128.webp')} 128w, ${assetUrl('/assets/brand/summit-mountain-symbol-160.webp')} 160w, ${assetUrl('/assets/brand/summit-mountain-symbol-320.webp')} 320w`}
                sizes="clamp(5.5rem, 10vw, 10.5rem)"
                width="320"
                height="259"
                alt=""
                loading="lazy"
                decoding="async"
              />
            </div>

            <div className="about-established-badge absolute -bottom-7 left-5 px-5 py-4 sm:left-8 sm:px-7 sm:py-5">
              <span className="block font-body text-[0.5625rem] font-bold uppercase tracking-[0.2em] text-summit-gold">{copy.established}</span>
              <span className="mt-1 block font-display text-2xl font-medium tracking-[-0.04em] sm:text-3xl">2018</span>
            </div>
          </div>

          <div className="about-executive-copy flex flex-col justify-end pt-6 lg:col-span-4 lg:col-start-9 lg:pt-16">
            <p data-about-copy className="font-display text-2xl font-medium leading-tight tracking-[-0.04em] text-[var(--color-ink)] sm:text-3xl">
              {copy.strapline}
            </p>
            <p data-about-copy className="mt-7 max-w-md font-body text-sm leading-7 text-[var(--color-muted)] sm:text-base">
              {copy.body}
            </p>

            <dl className="mt-10 border-t border-[var(--color-border)]">
              {facts.map((fact, index) => (
                <div
                  key={fact.label}
                  data-about-fact
                  className="grid grid-cols-[auto_1fr] gap-4 border-b border-[var(--color-border)] py-5"
                >
                  <dt className="font-body text-[0.625rem] font-bold uppercase tracking-[0.18em] text-summit-gold">0{index + 1} · {fact.label}</dt>
                  <dd className="justify-self-end text-right font-body text-xs font-semibold leading-5 text-[var(--color-ink)] sm:text-sm">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </Container>
    </section>
  )
}
