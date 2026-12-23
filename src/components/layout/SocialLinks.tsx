import { SOCIAL_LINKS, type SocialNetwork } from '../../config/contact'
import { useLocale } from '../../content/site'

const labels: Record<'en' | 'ar', Record<SocialNetwork, string>> = {
  en: { facebook: 'SUMMIT Construction on Facebook', instagram: 'SUMMIT Construction on Instagram', linkedin: 'SUMMIT Construction on LinkedIn' },
  ar: { facebook: 'سوميت للإنشاءات على فيسبوك', instagram: 'سوميت للإنشاءات على إنستجرام', linkedin: 'سوميت للإنشاءات على لينكدإن' },
}

const icons: Record<SocialNetwork, React.ReactNode> = {
  facebook: <path fill="currentColor" d="M13.6 21v-8.1h2.75l.42-3.2H13.6V7.66c0-.93.26-1.56 1.59-1.56h1.68V3.24A22.6 22.6 0 0 0 14.42 3.1c-2.43 0-4.1 1.48-4.1 4.2v2.4H7.58v3.2h2.74V21h3.28Z" />,
  instagram: <g fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="3.4" y="3.4" width="17.2" height="17.2" rx="4.8" /><circle cx="12" cy="12" r="4.1" /><circle cx="17" cy="7" r="1.15" fill="currentColor" stroke="none" /></g>,
  linkedin: <path fill="currentColor" d="M5.34 3.5a1.9 1.9 0 1 1 0 3.8 1.9 1.9 0 0 1 0-3.8ZM3.7 8.8h3.28V20H3.7V8.8Zm5.34 0h3.14v1.53h.05c.44-.83 1.5-1.7 3.1-1.7 3.32 0 3.93 2.18 3.93 5.02V20h-3.27v-5.63c0-1.34-.03-3.07-1.87-3.07-1.87 0-2.16 1.46-2.16 2.97V20H9.04V8.8Z" />,
}

export function SocialLinks() {
  const locale = useLocale()
  return (
    <ul className="footer-social" aria-label={locale === 'en' ? 'Social media' : 'حسابات التواصل الاجتماعي'}>
      {SOCIAL_LINKS.map(({ network, href }) => (
        <li key={network}>
          <a href={href} target="_blank" rel="noopener noreferrer" aria-label={labels[locale][network]}>
            <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">{icons[network]}</svg>
          </a>
        </li>
      ))}
    </ul>
  )
}
