import { useEffect, useRef } from 'react'
import type { Locale } from '../../data/portfolio'
import { specialPartner } from '../../data/organisations'
import { assetUrl } from '../../lib/assets'

export function SpecialPartnerFeature({ locale, placement }: { locale: Locale; placement: 'home' | 'page' }) {
  const featureRef = useRef<HTMLElement>(null)
  const headingId = `special-partner-${placement}-heading`

  useEffect(() => {
    const feature = featureRef.current
    if (!feature) return
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (reducedMotion.matches) {
      feature.dataset.visible = 'true'
      return
    }

    feature.dataset.motionEnhanced = 'true'
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      feature.dataset.visible = 'true'
      observer.disconnect()
    }, { rootMargin: '0px 0px -8%', threshold: .18 })
    observer.observe(feature)
    return () => observer.disconnect()
  }, [])

  return <section
    ref={featureRef}
    className={`special-partner-feature special-partner-feature--${placement}`}
    aria-labelledby={headingId}
    data-visible="false"
  >
    <div className="special-partner-feature__copy">
      <span className="special-partner-feature__index" aria-hidden="true">01 / 01</span>
      <header>
        <p>{locale === 'en' ? 'Special Partner' : 'شريك خاص'}</p>
        <h2 id={headingId}>{specialPartner.name[locale]}</h2>
      </header>
      <span className="special-partner-feature__rule" aria-hidden="true" />
    </div>
    <figure className="special-partner-feature__identity">
      <div className="special-partner-feature__plaque">
        <img
          src={assetUrl(specialPartner.logo)}
          alt={specialPartner.alt[locale]}
          width={specialPartner.width}
          height={specialPartner.height}
          loading="lazy"
          decoding="async"
        />
      </div>
    </figure>
  </section>
}
