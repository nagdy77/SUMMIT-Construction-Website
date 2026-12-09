import { useLocale } from '../../content/site'
import { Container } from '../ui/Container'
import { SpecialPartnerFeature } from './SpecialPartnerFeature'

export function HomeSpecialPartner() {
  const locale = useLocale()

  return <div className="home-special-partner">
    <Container>
      <SpecialPartnerFeature locale={locale} placement="home" />
    </Container>
  </div>
}
