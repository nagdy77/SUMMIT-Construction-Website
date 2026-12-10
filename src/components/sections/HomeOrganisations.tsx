import { useLocale } from '../../content/site'
import { allOrganisations } from '../../data/organisations'
import { OrganisationCarousel } from '../ui/OrganisationCarousel'
import { Container } from '../ui/Container'
import { SpecialPartnerFeature } from './SpecialPartnerFeature'

export function HomeOrganisations() {
  const locale = useLocale()
  const title = locale === 'en' ? 'Clients & Partners' : 'عملاؤنا وشركاؤنا'

  return <section className="home-organisations" aria-labelledby="home-organisations-heading">
    <Container>
      <header className="home-organisations__heading">
        <p>{locale === 'en' ? 'Built through collaboration' : 'نبني من خلال التعاون'}</p>
        <h2 id="home-organisations-heading">{title}</h2>
        <span aria-hidden="true" />
      </header>
    </Container>
    <div className="organisation-showcase">
      <SpecialPartnerFeature locale={locale} placement="home" />
      <OrganisationCarousel
        organisations={allOrganisations}
        locale={locale}
        label={locale === 'en' ? 'SUMMIT clients and partners logos' : 'شعارات عملاء وشركاء سوميت'}
        variant="home"
      />
    </div>
  </section>
}
