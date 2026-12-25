import { useLayoutEffect, useRef, useState, type CSSProperties } from 'react'
import { companyStatistics } from '../../data/companyStats'
import { useLocale } from '../../content/site'
import { Container } from '../ui/Container'

export function CompanyStatistics() {
  const locale = useLocale()
  const sectionRef = useRef<HTMLElement>(null)
  const [values, setValues] = useState<number[]>(() => companyStatistics.map((statistic) => statistic.value))

  useLayoutEffect(() => {
    const section = sectionRef.current
    if (!section) return
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reducedMotion) return

    section.dataset.statisticsEnhanced = 'true'
    setValues(companyStatistics.map(() => 0))
    const frames = new Set<number>()
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      observer.disconnect()
      section.dataset.entered = 'true'
      companyStatistics.forEach((statistic, index) => {
        const delay = index * 130
        const duration = statistic.value >= 100_000 ? 2100 : 1550
        const startedAt = performance.now() + delay
        const animate = (now: number) => {
          const progress = Math.max(0, Math.min(1, (now - startedAt) / duration))
          const eased = 1 - ((1 - progress) ** 4)
          setValues((current) => {
            const next = [...current]
            next[index] = Math.round(statistic.value * eased)
            return next
          })
          if (progress < 1) frames.add(requestAnimationFrame(animate))
        }
        frames.add(requestAnimationFrame(animate))
      })
    }, { threshold: .28 })
    observer.observe(section)

    return () => {
      observer.disconnect()
      frames.forEach(cancelAnimationFrame)
    }
  }, [])

  // Both languages use the same digits (0-9), as everywhere else on the site.
  const numberFormatter = new Intl.NumberFormat('en-US')

  return <section
    ref={sectionRef}
    className="company-statistics"
    aria-labelledby="company-statistics-heading"
  >
    <Container>
      <header className="company-statistics__heading">
        <p>{locale === 'en' ? 'SUMMIT by the numbers' : 'سوميت بالأرقام'}</p>
        <h2 id="company-statistics-heading">{locale === 'en' ? 'Measured experience. Built impact.' : 'خبرةٌ تُقاس. وأثرٌ يُبنى.'}</h2>
      </header>
      <div className="company-statistics__grid">
        {companyStatistics.map((statistic, index) => <article
          className={`company-statistic company-statistic--${statistic.id}`}
          style={{ '--statistic-index': index } as CSSProperties}
          key={statistic.id}
        >
          <span className="company-statistic__line" aria-hidden="true" />
          <p className="company-statistic__value" aria-hidden="true">
            <strong>{numberFormatter.format(values[index])}</strong>
            <span>{statistic.suffix}</span>
            {statistic.unit[locale] ? <small>{statistic.unit[locale]}</small> : null}
          </p>
          <p className="company-statistic__label">{statistic.label[locale]}</p>
          {statistic.note ? <p className="company-statistic__note">{statistic.note[locale]}</p> : null}
          <span className="sr-only">{numberFormatter.format(statistic.value)}{statistic.suffix} {statistic.unit[locale]} — {statistic.label[locale]}</span>
        </article>)}
      </div>
    </Container>
  </section>
}
