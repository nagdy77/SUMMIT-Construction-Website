import { useLocale } from '../../content/site'
import { sitePath } from '../../lib/routes'

/** Corporate portfolio (English, December 2026). Update the size below when the file is replaced. */
export function PortfolioDownload({ className = '' }: { className?: string }) {
  const isEnglish = useLocale() === 'en'
  return (
    <p className={`portfolio-download ${className}`}>
      <a
        className="summit-button button-gold min-h-12 border px-6 py-3 font-body text-[0.6875rem] font-bold uppercase tracking-[0.16em]"
        href={sitePath('/assets/company/SUMMIT-Construction-Portfolio.pdf')}
        type="application/pdf"
        download
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 4v11m-5-5 5 5 5-5M5 20h14" /></svg>
        <span>{isEnglish ? 'Download our portfolio' : 'حمّل ملف أعمالنا'}</span>
      </a>
      <span className="portfolio-download__meta">{isEnglish ? 'PDF · 5.6 MB' : 'ملف PDF بالإنجليزية · 5.6 ميجابايت'}</span>
    </p>
  )
}
