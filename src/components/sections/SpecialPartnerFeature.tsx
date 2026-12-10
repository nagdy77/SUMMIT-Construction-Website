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

  return <article
    ref={featureRef}
    className={`special-partner special-partner--${placement}`}
    aria-labelledby={headingId}
    data-visible="false"
  >
    <header className="special-partner__title">
      <h3 id={headingId}>{locale === 'en' ? 'Special Partner' : 'شريك خاص'}</h3>
    </header>
    <figure className="special-partner__body">
      <div className="special-partner__plaque">
        <img
          src={assetUrl(specialPartner.logo)}
          alt={specialPartner.alt[locale]}
          width={specialPartner.width}
          height={specialPartner.height}
          loading="lazy"
          decoding="async"
        />
      </div>
      <figcaption>{specialPartner.name[locale]}</figcaption>
    </figure>
  </article>
}
