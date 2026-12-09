import { useCallback, useEffect, useRef, type PointerEvent as ReactPointerEvent } from 'react'
import type { Locale } from '../../data/portfolio'
import type { ProfileOrganisation } from '../../data/organisations'
import { assetSrcSet, assetUrl } from '../../lib/assets'

type CarouselProps = {
  organisations: readonly ProfileOrganisation[]
  locale: Locale
  label: string
  variant?: 'home' | 'clients'
}

type ManualMotion = { from: number; to: number; startedAt: number; duration: number }
type DragState = { pointerId: number; startX: number; startOffset: number; moved: boolean }

function OrganisationCard({ organisation, locale, duplicate = false, staticCard = false }: {
  organisation: ProfileOrganisation
  locale: Locale
  duplicate?: boolean
  staticCard?: boolean
}) {
  const category = organisation.category === 'client'
    ? locale === 'en' ? 'Client' : 'عميل'
    : locale === 'en' ? 'Partner' : 'شريك'

  return <article
    className={`client-logo-card client-logo-card--unlinked${staticCard ? ' client-logo-card--static' : ''}`}
    aria-hidden={duplicate || undefined}
    data-organisation-name={organisation.name}
  >
    <div className={`client-logo-image client-logo-image--${organisation.mark}`}>
      <img
        src={assetUrl(organisation.logo)}
        srcSet={organisation.srcSet ? assetSrcSet(organisation.srcSet) : undefined}
        sizes={organisation.sizes}
        alt={duplicate ? '' : locale === 'en' ? `${organisation.name} logo` : `شعار ${organisation.name}`}
        width={organisation.width ?? 640}
        height={organisation.height ?? 360}
        loading="lazy"
        decoding="async"
        draggable="false"
      />
    </div>
    <div className="client-logo-meta">
      <strong>{organisation.name}</strong>
      <span>{category}</span>
    </div>
  </article>
}

function LogoSet({ organisations, locale, duplicate = false }: {
  organisations: readonly ProfileOrganisation[]
  locale: Locale
  duplicate?: boolean
}) {
  return <div className="client-logo-set" aria-hidden={duplicate || undefined}>
    {organisations.map((organisation) => <OrganisationCard
      organisation={organisation}
      locale={locale}
      duplicate={duplicate}
      key={`${duplicate ? 'duplicate-' : ''}${organisation.name}`}
    />)}
  </div>
}

const normaliseOffset = (value: number, width: number) => width > 0 ? ((value % width) + width) % width : 0
const easeOutQuart = (value: number) => 1 - ((1 - value) ** 4)

export function OrganisationCarousel({ organisations, locale, label, variant = 'clients' }: CarouselProps) {
  const viewportRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const offsetRef = useRef(0)
  const cycleWidthRef = useRef(0)
  const cardWidthRef = useRef(0)
  const renderedOffsetRef = useRef<number | null>(null)
  const dragRef = useRef<DragState | null>(null)
  const manualMotionRef = useRef<ManualMotion | null>(null)
  const hoveredRef = useRef(false)
  const focusedRef = useRef(false)
  const visibleRef = useRef(true)
  const reducedMotionRef = useRef(false)
  const resumeAtRef = useRef(0)

  const renderOffset = useCallback(() => {
    if (!trackRef.current) return
    const renderedOffset = normaliseOffset(offsetRef.current, cycleWidthRef.current)
    if (renderedOffsetRef.current === renderedOffset) return
    renderedOffsetRef.current = renderedOffset
    trackRef.current.style.transform = `translate3d(${-renderedOffset}px, 0, 0)`
  }, [])

  const moveBy = useCallback((direction: -1 | 1) => {
    const distance = cardWidthRef.current || Math.min(window.innerWidth * .72, 288)
    const now = performance.now()
    manualMotionRef.current = reducedMotionRef.current
      ? null
      : { from: offsetRef.current, to: offsetRef.current + (distance * direction), startedAt: now, duration: 620 }
    if (reducedMotionRef.current) {
      offsetRef.current += distance * direction
      renderOffset()
    }
    resumeAtRef.current = now + 1800
  }, [renderOffset])

  useEffect(() => {
    const viewport = viewportRef.current
    const track = trackRef.current
    const firstSet = track?.querySelector<HTMLElement>('.client-logo-set')
    if (!viewport || !track || !firstSet) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const updateMotionPreference = () => { reducedMotionRef.current = reducedMotion.matches }
    updateMotionPreference()
    reducedMotion.addEventListener('change', updateMotionPreference)

    let measureFrame = 0
    const measure = () => {
      const cycleWidth = firstSet.getBoundingClientRect().width
      const firstCard = firstSet.querySelector<HTMLElement>('.client-logo-card')
      const cardWidth = firstCard?.getBoundingClientRect().width ?? 0
      cancelAnimationFrame(measureFrame)
      measureFrame = requestAnimationFrame(() => {
        cycleWidthRef.current = cycleWidth
        cardWidthRef.current = cardWidth
        offsetRef.current = normaliseOffset(offsetRef.current, cycleWidth)
        renderedOffsetRef.current = null
        renderOffset()
      })
    }
    const resizeObserver = new ResizeObserver(measure)
    resizeObserver.observe(firstSet)
    measure()

    const intersectionObserver = new IntersectionObserver(([entry]) => {
      visibleRef.current = entry.isIntersecting
    }, { threshold: .08 })
    intersectionObserver.observe(viewport)

    let frame = 0
    let previousTime = performance.now()
    const speed = variant === 'home' ? 27 : 22
    const tick = (now: number) => {
      const delta = Math.min(64, now - previousTime)
      previousTime = now
      const manual = manualMotionRef.current
      let changed = false

      if (manual) {
        const progress = Math.min(1, (now - manual.startedAt) / manual.duration)
        offsetRef.current = manual.from + ((manual.to - manual.from) * easeOutQuart(progress))
        changed = true
        if (progress >= 1) {
          manualMotionRef.current = null
          resumeAtRef.current = now + 900
        }
      } else if (
        !reducedMotionRef.current
        && visibleRef.current
        && !hoveredRef.current
        && !focusedRef.current
        && !dragRef.current
        && !document.hidden
        && now >= resumeAtRef.current
      ) {
        offsetRef.current += speed * delta / 1000
        changed = true
      }

      if (changed) renderOffset()
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(frame)
      cancelAnimationFrame(measureFrame)
      resizeObserver.disconnect()
      intersectionObserver.disconnect()
      reducedMotion.removeEventListener('change', updateMotionPreference)
    }
  }, [renderOffset, variant])

  const handlePointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.button !== 0) return
    manualMotionRef.current = null
    dragRef.current = { pointerId: event.pointerId, startX: event.clientX, startOffset: offsetRef.current, moved: false }
    event.currentTarget.setPointerCapture(event.pointerId)
    event.currentTarget.dataset.dragging = 'true'
  }

  const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current
    if (!drag || drag.pointerId !== event.pointerId) return
    const delta = event.clientX - drag.startX
    drag.moved = drag.moved || Math.abs(delta) > 4
    offsetRef.current = drag.startOffset - delta
    renderOffset()
  }

  const finishPointerInteraction = (event: ReactPointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current
    if (!drag || drag.pointerId !== event.pointerId) return
    if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId)
    dragRef.current = null
    delete event.currentTarget.dataset.dragging
    focusedRef.current = false
    event.currentTarget.blur()
    resumeAtRef.current = performance.now() + 1500
  }

  const previousLabel = locale === 'en' ? 'Previous logos' : 'الشعارات السابقة'
  const nextLabel = locale === 'en' ? 'Next logos' : 'الشعارات التالية'

  return <div className={`organisation-carousel-shell organisation-carousel-shell--${variant}`}>
    <div className="organisation-carousel-toolbar">
      <span>{locale === 'en' ? 'Drag or swipe to explore' : 'اسحب لاستعراض الشعارات'}</span>
      <div className="organisation-carousel-controls" aria-label={locale === 'en' ? 'Logo carousel controls' : 'أدوات تحكم عرض الشعارات'}>
        <button type="button" onClick={() => moveBy(-1)} aria-label={previousLabel}>{locale === 'ar' ? '→' : '←'}</button>
        <button type="button" onClick={() => moveBy(1)} aria-label={nextLabel}>{locale === 'ar' ? '←' : '→'}</button>
      </div>
    </div>
    <div
      ref={viewportRef}
      className={`client-logo-carousel client-logo-carousel--${variant}`}
      role="region"
      aria-label={label}
      tabIndex={0}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={finishPointerInteraction}
      onPointerCancel={finishPointerInteraction}
      onMouseEnter={() => { hoveredRef.current = true }}
      onMouseLeave={() => { hoveredRef.current = false }}
      onFocus={() => { focusedRef.current = true }}
      onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) focusedRef.current = false }}
      onKeyDown={(event) => {
        if (event.key === 'ArrowLeft') { event.preventDefault(); moveBy(locale === 'ar' ? 1 : -1) }
        if (event.key === 'ArrowRight') { event.preventDefault(); moveBy(locale === 'ar' ? -1 : 1) }
      }}
    >
      <div ref={trackRef} className="client-logo-track">
        <LogoSet organisations={organisations} locale={locale} />
        <LogoSet organisations={organisations} locale={locale} duplicate />
      </div>
    </div>
  </div>
}

export function OrganisationGrid({ organisations, locale }: { organisations: readonly ProfileOrganisation[]; locale: Locale }) {
  return <div className="partner-logo-grid">
    {organisations.map((organisation) => <OrganisationCard
      organisation={organisation}
      locale={locale}
      staticCard
      key={organisation.name}
    />)}
  </div>
}
