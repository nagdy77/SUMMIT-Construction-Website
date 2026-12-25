export const COMPANY_EMAIL = 'projects@summit-constructions.com'
export const WHATSAPP_NUMBER = '201009666337'
export const WHATSAPP_DISPLAY_NUMBER = '+20 100 966 6337'
export const PHONE_HREF = `tel:+${WHATSAPP_NUMBER}`
/** Office lines and address, confirmed by SUMMIT for the December 2026 corporate portfolio. */
export const OFFICE_PHONES = [
  { display: '+20 10 6007 1448', href: 'tel:+201060071448' },
  { display: '+20 10 0043 1271', href: 'tel:+201000431271' },
] as const
export const COMPANY_ADDRESS = {
  en: '13B Said Zakria, Safarat District, Nasr City, Cairo, Egypt',
  ar: '13ب شارع سعيد زكريا، حي السفارات، مدينة نصر، القاهرة، مصر',
} as const
/** From the commercial register extract of 10 December 2026 and the VAT registration certificate. */
export const COMMERCIAL_REGISTER_NUMBER = '122873'
export const TAX_REGISTRATION_NUMBER = '731-363-787'
/** Official profiles supplied by SUMMIT. Keep in step with `sameAs` in scripts/prerender-routes.mjs. */
export const SOCIAL_LINKS = [
  { network: 'facebook', href: 'https://www.facebook.com/people/Summit-Construction/61595298212601/' },
  { network: 'instagram', href: 'https://www.instagram.com/summit_construction_/' },
  { network: 'linkedin', href: 'https://www.linkedin.com/company/summit-constructions-egypt/' },
] as const
export type SocialNetwork = (typeof SOCIAL_LINKS)[number]['network']

export type ContactLocale = 'en' | 'ar'
export type WhatsAppIntent = 'quote' | 'general' | 'project'

const messages: Record<ContactLocale, Record<Exclude<WhatsAppIntent, 'project'>, string>> = {
  en: {
    quote: 'Hello SUMMIT Construction, I would like to request a quotation for my project.',
    general: 'Hello SUMMIT Construction, I would like to discuss my project requirements and request a quotation.',
  },
  ar: {
    quote: 'مرحبًا سوميت، أرغب في طلب عرض سعر لمشروعي.',
    general: 'مرحبًا سوميت، أرغب في مناقشة متطلبات مشروعي وطلب عرض سعر.',
  },
}

export const whatsappUnavailableCopy: Record<ContactLocale, string> = {
  en: 'WhatsApp is temporarily unavailable.',
  ar: 'واتساب غير متاح مؤقتًا.',
}

function normalizedWhatsAppNumber(number: string | null) {
  if (!number) return null
  const digits = number.replace(/\D/g, '').replace(/^00/, '')
  return /^\d{8,15}$/.test(digits) ? digits : null
}

export function whatsappMessage(intent: WhatsAppIntent, locale: ContactLocale, projectTitle?: string) {
  if (intent !== 'project') return messages[locale][intent]
  const title = projectTitle?.trim()
  if (!title) return messages[locale].general
  return locale === 'en'
    ? `Hello SUMMIT Construction, I would like to discuss the ${title} project and request a quotation.`
    : `مرحبًا سوميت، أرغب في مناقشة مشروع ${title} وطلب عرض سعر.`
}

export function whatsappTextHref(text: string) {
  const number = normalizedWhatsAppNumber(WHATSAPP_NUMBER)
  return number ? `https://wa.me/${number}?text=${encodeURIComponent(text)}` : null
}

export function whatsappHref(intent: WhatsAppIntent, locale: ContactLocale, projectTitle?: string) {
  return whatsappTextHref(whatsappMessage(intent, locale, projectTitle))
}
