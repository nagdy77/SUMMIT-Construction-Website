import { Container } from '../ui/Container'
import { assetUrl } from '../../lib/assets'
import { useCopy, useLocale } from '../../content/site'
import { routePath } from '../../lib/routes'
import { COMMERCIAL_REGISTER_NUMBER, COMPANY_ADDRESS, COMPANY_EMAIL, OFFICE_PHONES, TAX_REGISTRATION_NUMBER } from '../../config/contact'
import { WhatsAppAction } from '../contact/WhatsAppAction'
import { SocialLinks } from './SocialLinks'

export function Footer() {
  const locale = useLocale()
  const copy = useCopy()
  const footerNavigation = [
    { label: copy.nav.home, page: 'home' }, { label: copy.nav.about, page: 'about' }, { label: copy.nav.services, page: 'services' },
    { label: copy.nav.projects, page: 'projects' }, { label: copy.nav.clients, page: 'clients' },
    { label: copy.nav.contact, page: 'contact' }, { label: copy.nav.privacy, page: 'privacy' },
  ]
  return (
    <footer className="site-footer border-t border-[var(--color-border)] text-[var(--color-ink)]">
      <Container className="grid gap-10 pb-20 pt-12 sm:grid-cols-2 sm:items-end lg:grid-cols-12 lg:pb-20 lg:pt-16">
        <div className="grid justify-items-start gap-4 lg:col-span-3">
          <a data-magnetic href={routePath(locale)} className="inline-flex" aria-label="SUMMIT Construction home"><img src={assetUrl('/assets/brand/summit-logo-gold-160.webp')} srcSet={`${assetUrl('/assets/brand/summit-logo-gold-160.webp')} 160w, ${assetUrl('/assets/brand/summit-logo-gold-320.webp')} 320w`} sizes="90px" alt="SUMMIT Construction" width="160" height="143" loading="lazy" decoding="async" className="h-20 w-auto object-contain" /></a>
          <WhatsAppAction intent="general" compact className="footer-whatsapp-action">{locale === 'en' ? 'Contact Us on WhatsApp' : 'تواصل معنا عبر واتساب'}</WhatsAppAction>
          {OFFICE_PHONES.map((phone) => <a key={phone.href} className="footer-phone" dir="ltr" href={phone.href}>{phone.display}</a>)}
          <a className="footer-email" href={`mailto:${COMPANY_EMAIL}`}>{COMPANY_EMAIL}</a>
          <address className="footer-address">{COMPANY_ADDRESS[locale]}</address>
          <SocialLinks />
        </div>
        <nav aria-label={copy.nav.home} className="grid grid-cols-[repeat(2,auto)] justify-start gap-x-8 gap-y-2 sm:justify-self-end lg:col-span-6 lg:grid-cols-[repeat(3,auto)] lg:justify-self-center xl:grid-cols-[repeat(4,auto)]">
          {footerNavigation.map((item) => <a key={item.page} className="flex min-h-11 items-center whitespace-nowrap font-body text-[0.6875rem] font-bold uppercase tracking-[0.12em] text-[var(--color-muted)] transition-colors hover:text-[var(--color-accent)]" href={routePath(locale, item.page)}>{item.label}</a>)}
        </nav>
        <p className="font-body text-[0.6875rem] leading-5 text-[var(--color-muted)] sm:col-span-2 lg:col-span-3 lg:text-right rtl:lg:text-left">© {new Date().getFullYear()} SUMMIT Construction.<br />{locale === 'en' ? 'Egyptian joint stock company, established 2018.' : 'شركة مساهمة مصرية، تأسست عام 2018.'}<br />{locale === 'en' ? 'Commercial Register No.' : 'سجل تجاري رقم'} <bdi dir="ltr" className="whitespace-nowrap">{COMMERCIAL_REGISTER_NUMBER}</bdi><br />{locale === 'en' ? 'Tax / VAT Registration No.' : 'رقم التسجيل الضريبي'} <bdi dir="ltr" className="whitespace-nowrap">{TAX_REGISTRATION_NUMBER}</bdi><br />{locale === 'en' ? 'All rights reserved.' : 'جميع الحقوق محفوظة.'}</p>
      </Container>
    </footer>
  )
}
