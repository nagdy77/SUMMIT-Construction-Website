import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Container } from '../ui/Container'
import { assetSrcSet, assetUrl } from '../../lib/assets'
import { useHomeCopy, useLocale } from '../../content/site'

gsap.registerPlugin(ScrollTrigger)

export function MaterialStudy() {
  const locale = useLocale()
  const copy = useHomeCopy().material
  const rootRef = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    const root = rootRef.current
    if (!root) return
    const media = gsap.matchMedia()
    media.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from(root.querySelector('[data-material-frame]'), {
        clipPath: 'polygon(0 0,85% 0,65% 100%,0 100%)',
        duration: 1.2,
        ease: 'power3.out',
        scrollTrigger: { trigger: root, start: 'top 80%' },
      })
    })
    media.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo(root.querySelector('[data-material-image]'), { yPercent: -4 }, {
        yPercent: 4, ease: 'none', scrollTrigger: { trigger: root, start: 'top bottom', end: 'bottom top', scrub: 0.8 },
      })
    })
    return () => media.revert()
  }, [])

  return (
    <section ref={rootRef} aria-label="A study in materials" className="material-study relative overflow-hidden border-t border-[var(--color-border)] py-14 lg:py-20">
      <Container className="grid items-center gap-9 lg:grid-cols-12 lg:gap-14">
        <div className="relative lg:col-span-5">
          <p className="mb-5 text-[0.625rem] font-semibold uppercase tracking-[0.23em] text-[var(--color-accent)]">{copy.label}</p>
          <h2 className="display-heading max-w-[11ch] text-[clamp(2.8rem,4.8vw,5rem)] font-medium leading-[0.98] tracking-[-0.05em]">{copy.title[0]} <span className="editorial-accent text-[var(--color-accent)]">{copy.title[1]}</span></h2>
          <p className="mt-6 max-w-sm text-sm leading-7 text-[var(--color-muted)]">{copy.body}</p>
        </div>
        <figure data-material-frame className="relative h-[17rem] overflow-hidden bg-summit-charcoal [clip-path:polygon(0_0,100%_0,100%_100%,0_100%)] sm:h-[24rem] lg:col-span-7 lg:h-[26rem]">
          <picture>
            <source media="(max-width: 767px)" srcSet={assetSrcSet('/assets/projects/portfolio/mohamed-ali-palace/04-480.webp 480w, /assets/projects/portfolio/mohamed-ali-palace/04-720.webp 720w')} sizes="100vw" type="image/webp" />
            <img data-material-image src={assetUrl('/assets/projects/portfolio/mohamed-ali-palace/04-1565.webp')} srcSet={assetSrcSet('/assets/projects/portfolio/mohamed-ali-palace/04-480.webp 480w, /assets/projects/portfolio/mohamed-ali-palace/04-720.webp 720w, /assets/projects/portfolio/mohamed-ali-palace/04-1080.webp 1080w, /assets/projects/portfolio/mohamed-ali-palace/04-1565.webp 1565w')} sizes="(max-width: 767px) 100vw, 60vw" alt={locale === 'en' ? 'Restored chandelier hall and marble floor at Mohamed Ali Palace' : 'قاعة الثريات والأرضية الرخامية المرممة في قصر محمد علي'} width="1565" height="1005" loading="lazy" decoding="async" className="absolute -top-[5%] h-[110%] w-full object-cover object-center" />
          </picture>
          <div className="absolute inset-0 border border-summit-gold/40" aria-hidden="true" />
          <div className="absolute bottom-5 left-5 right-5 flex justify-between border-t border-white/40 pt-3 text-[0.55rem] font-semibold uppercase tracking-[0.18em] text-white" aria-hidden="true"><span>{copy.caption}</span><span>SUMMIT</span></div>
        </figure>
      </Container>
    </section>
  )
}
