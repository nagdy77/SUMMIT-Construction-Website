import { useEffect, useState, type FormEvent } from 'react'
import { useCopy, useLocale } from '../../content/site'
import { COMPANY_EMAIL, whatsappTextHref } from '../../config/contact'
import { WhatsAppIcon } from './WhatsAppAction'

const formCopy = {
  en: {
    eyebrow: 'Project enquiry',
    title: 'Tell us about your project.',
    note: 'Your details open as a ready message in your own email app or WhatsApp. You review it and press send.',
    name: 'Name', company: 'Company', type: 'Project type', phone: 'Phone', message: 'Project details',
    choose: 'Select a service', other: 'Other', optional: 'optional',
    email: 'Continue by email', whatsapp: 'Continue on WhatsApp',
    subject: 'Project enquiry',
  },
  ar: {
    eyebrow: 'استفسار عن مشروع',
    title: 'حدّثنا عن مشروعك.',
    note: 'تُفتح بياناتك كرسالة جاهزة في تطبيق البريد الإلكتروني لديك أو في واتساب، لتراجعها ثم ترسلها بنفسك.',
    name: 'الاسم', company: 'الشركة', type: 'نوع المشروع', phone: 'رقم الهاتف', message: 'تفاصيل المشروع',
    choose: 'اختر الخدمة', other: 'أخرى', optional: 'اختياري',
    email: 'المتابعة بالبريد الإلكتروني', whatsapp: 'المتابعة عبر واتساب',
    subject: 'استفسار عن مشروع',
  },
} as const

/** Prepares the enquiry in the visitor's email app or WhatsApp; the static site itself sends and stores nothing. */
export function EnquiryForm() {
  const locale = useLocale()
  const services = useCopy().serviceDetails
  const copy = formCopy[locale]
  const [projectType, setProjectType] = useState('')

  // Service pages link here with ?interest=<service>, so the visitor does not choose it twice.
  useEffect(() => {
    const interest = new URLSearchParams(window.location.search).get('interest')
    const service = services.find((item) => item.slug === interest)
    if (service) setProjectType(service.title)
  }, [services])

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const text = ([
      [copy.name, 'name'], [copy.company, 'company'], [copy.type, 'type'], [copy.phone, 'phone'], [copy.message, 'message'],
    ] as const)
      .map(([label, field]) => [label, String(data.get(field) ?? '').trim()])
      .filter(([, value]) => value)
      .map(([label, value]) => `${label}: ${value}`)
      .join('\n')
    const submitter = (event.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null
    const whatsapp = submitter?.value === 'whatsapp' ? whatsappTextHref(text) : null
    if (whatsapp) window.open(whatsapp, '_blank', 'noopener,noreferrer')
    else window.location.href = `mailto:${COMPANY_EMAIL}?subject=${encodeURIComponent(`${copy.subject} – ${projectType}`)}&body=${encodeURIComponent(text.replaceAll('\n', '\r\n'))}`
  }

  return <section className="enquiry" aria-labelledby="enquiry-heading" data-reveal>
    <header>
      <p className="eyebrow">{copy.eyebrow}</p>
      <h2 id="enquiry-heading">{copy.title}</h2>
      <p id="enquiry-note">{copy.note}</p>
    </header>
    <form className="enquiry-form" onSubmit={handleSubmit} aria-describedby="enquiry-note">
      <label><span>{copy.name}</span><input name="name" autoComplete="name" maxLength={100} required /></label>
      <label><span>{copy.company} <small>({copy.optional})</small></span><input name="company" autoComplete="organization" maxLength={120} /></label>
      <label><span>{copy.type}</span><select name="type" value={projectType} onChange={(event) => setProjectType(event.target.value)} required>
        <option value="" disabled>{copy.choose}</option>
        {services.map((service) => <option key={service.slug} value={service.title}>{service.title}</option>)}
        <option value={copy.other}>{copy.other}</option>
      </select></label>
      <label><span>{copy.phone}</span><input name="phone" type="tel" dir="ltr" autoComplete="tel" maxLength={30} required /></label>
      <label className="enquiry-form__wide"><span>{copy.message}</span><textarea name="message" rows={5} maxLength={1200} required /></label>
      <div className="enquiry-form__actions">
        <button type="submit" name="channel" value="email" className="whatsapp-primary-action">{copy.email}</button>
        <button type="submit" name="channel" value="whatsapp" className="whatsapp-primary-action enquiry-form__secondary"><WhatsAppIcon size={18} />{copy.whatsapp}</button>
      </div>
    </form>
  </section>
}
