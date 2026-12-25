type FoundersHeadingProps = {
  locale: 'en' | 'ar'
  id?: string
  className?: string
  /** 1 where the founders open the page (About), otherwise a section heading. */
  level?: 1 | 2
}

const foundersHeadingCopy = {
  en: { lead: 'Meet the', emphasis: 'Founders', full: 'Meet the Founders' },
  ar: { lead: 'تعرّف إلى', emphasis: 'المؤسسين', full: 'تعرّف إلى المؤسسين' },
} as const

/** Page-title context for search engines where this heading is the page's H1 (About). */
const brandLead = {
  en: 'About SUMMIT Construction, an Egyptian construction and restoration company: ',
  ar: 'عن سوميت للإنشاءات، شركة مصرية للإنشاءات والترميم: ',
} as const

export function FoundersHeading({ locale, id, className = '', level = 2 }: FoundersHeadingProps) {
  const copy = foundersHeadingCopy[locale]
  const Heading = level === 1 ? 'h1' : 'h2'
  return <div className={`founders-editorial-heading ${className}`.trim()} data-founders-heading>
    <span className="founders-editorial-heading__line" data-founders-heading-line aria-hidden="true" />
    <Heading id={id} className="founders-editorial-heading__title" aria-label={copy.full}>
      {level === 1 ? <span className="sr-only">{brandLead[locale]}</span> : null}
      <span className="founders-editorial-heading__lead" data-founders-heading-part>{copy.lead}</span>{' '}
      <span className="founders-editorial-heading__emphasis" data-founders-heading-part>{copy.emphasis}</span>
    </Heading>
  </div>
}
