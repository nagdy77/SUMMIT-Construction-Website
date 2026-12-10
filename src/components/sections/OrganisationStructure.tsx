import { useEffect, useRef } from 'react'
import type { Locale } from '../../data/portfolio'
// Inlined so the styles ship only with the About page, including its prerendered HTML.
import styles from './organisation-structure.css?inline'

type Department = { name: string; roles: Array<{ title: string; units?: string[] }> }

type StructureCopy = {
  eyebrow: string
  heading: string
  leadership: string
  founders: Array<{ name: string; role: string }>
  departments: Department[]
  shared: { heading: string; status: string; note: string; services: string[] }
}

// Official company hierarchy. Roles within a department are listed without
// implying a reporting order between them.
const structure: Record<Locale, StructureCopy> = {
  en: {
    eyebrow: 'How we are organised',
    heading: 'Organisational Structure',
    leadership: 'Executive Leadership',
    founders: [
      { name: 'Ahmed El Esawy', role: 'Founder' },
      { name: 'Mohamed Abdel Moniem Haroun', role: 'Co-Founder' },
    ],
    departments: [
      {
        name: 'Finishing Department',
        roles: [{ title: 'Project Manager' }, { title: 'Site Supervisor' }, { title: 'Technical Office', units: ['Architectural', 'MEP'] }],
      },
      {
        name: 'Restoration Department',
        roles: [{ title: 'Project Manager' }, { title: 'Technical Office Engineer' }, { title: 'Site Supervisor' }, { title: 'Restoration Craftsmen' }],
      },
    ],
    shared: {
      heading: 'Shared Services',
      status: 'Proposed',
      note: 'Proposed to support both departments',
      services: ['Contracts & Quantity Surveying', 'Procurement & Warehouses', 'Accounting & Finance', 'HSE & Quality'],
    },
  },
  ar: {
    eyebrow: 'كيف ننظّم أعمالنا',
    heading: 'الهيكل التنظيمي',
    leadership: 'الإدارة العليا',
    founders: [
      { name: 'أحمد العيسوي', role: 'المؤسس' },
      { name: 'محمد عبد المنعم هارون', role: 'الشريك المؤسس' },
    ],
    departments: [
      {
        name: 'إدارة التشطيبات',
        roles: [{ title: 'مدير المشروع' }, { title: 'مشرف الموقع' }, { title: 'المكتب الفني', units: ['معماري', 'كهروميكانيكا'] }],
      },
      {
        name: 'إدارة الترميم',
        roles: [{ title: 'مدير المشروع' }, { title: 'مهندس المكتب الفني' }, { title: 'مشرف الموقع' }, { title: 'حرفيو الترميم' }],
      },
    ],
    shared: {
      heading: 'الخدمات المشتركة',
      status: 'مقترحة',
      note: 'خدمات مقترحة لدعم الإدارتين',
      services: ['العقود وحصر الكميات', 'المشتريات والمخازن', 'الحسابات والشؤون المالية', 'السلامة والصحة المهنية والبيئة والجودة'],
    },
  },
}

export function OrganisationStructure({ locale }: { locale: Locale }) {
  const sectionRef = useRef<HTMLElement>(null)
  const copy = structure[locale]

  useEffect(() => {
    const section = sectionRef.current
    if (!section || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        entry.target.setAttribute('data-entered', 'true')
        observer.unobserve(entry.target)
      }
    }, { rootMargin: '0px 0px -8%' })
    section.dataset.motion = 'ready'
    section.querySelectorAll('[data-org-reveal]').forEach((node) => observer.observe(node))
    return () => {
      observer.disconnect()
      delete section.dataset.motion
    }
  }, [])

  return <section ref={sectionRef} className="org-structure" aria-labelledby="org-structure-heading">
    <style dangerouslySetInnerHTML={{ __html: styles }} />
    <header className="org-structure__header" data-org-reveal>
      <p className="eyebrow">{copy.eyebrow}</p>
      <h2 id="org-structure-heading">{copy.heading}</h2>
    </header>

    <div className="org-chart">
      <div className="org-leadership" data-org-reveal>
        <h3 className="org-leadership__label">{copy.leadership}</h3>
        <ul className="org-founders">
          {copy.founders.map((founder) => <li key={founder.name}>
            <strong>{founder.name}</strong>
            <span>{founder.role}</span>
          </li>)}
        </ul>
      </div>

      <span className="org-link org-link--branch" aria-hidden="true" data-org-reveal />

      <div className="org-departments">
        {copy.departments.map((department) => <div className="org-department" key={department.name} data-org-reveal>
          <h3>{department.name}</h3>
          <ul>
            {department.roles.map((role) => <li key={role.title}>
              {role.title}
              {role.units ? <ul aria-label={role.title}>{role.units.map((unit) => <li key={unit}>{unit}</li>)}</ul> : null}
            </li>)}
          </ul>
        </div>)}
      </div>

      <span className="org-link org-link--support" aria-hidden="true" data-org-reveal />

      <div className="org-shared" data-org-reveal>
        <div className="org-shared__title">
          <h3>{copy.shared.heading}</h3>
          <span>{copy.shared.status}</span>
        </div>
        <p>{copy.shared.note}</p>
        <ul>{copy.shared.services.map((service) => <li key={service}>{service}</li>)}</ul>
      </div>
    </div>
  </section>
}
