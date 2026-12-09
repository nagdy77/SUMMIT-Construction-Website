import { AboutPreview } from '../components/sections/AboutPreview'
import { CompanyStatistics } from '../components/sections/CompanyStatistics'
import { ContactCTA } from '../components/sections/ContactCTA'
import { FeaturedProjects } from '../components/sections/FeaturedProjects'
import { Hero } from '../components/sections/Hero'
import { HomeOrganisations } from '../components/sections/HomeOrganisations'
import { HomeSpecialPartner } from '../components/sections/HomeSpecialPartner'
import { ParallaxStory } from '../components/sections/ParallaxStory'
import { MaterialStudy } from '../components/sections/MaterialStudy'
import { Services } from '../components/sections/Services'
import { Footer } from '../components/layout/Footer'
import { Header } from '../components/layout/Header'
import { FloatingControls } from '../components/layout/FloatingControls'
import { useHomeCopy } from '../content/site'
import { hasProjectMedia } from '../data/projects'

export default function Home({ entranceReady = true }: { entranceReady?: boolean }) {
  const copy = useHomeCopy()

  return (
    <>
      <div className="site-shell flex min-h-screen flex-col bg-[var(--color-page)] text-[var(--color-ink)]">
        <a className="skip-link" href="#main-content">
          {copy.skip}
        </a>
        <Header />
        <main id="main-content" className="w-full flex-1">
          <Hero entranceReady={entranceReady} />
          <CompanyStatistics />
          <HomeOrganisations />
          <HomeSpecialPartner />
          <AboutPreview />
          <Services />
          <ParallaxStory />
          {hasProjectMedia ? <FeaturedProjects /> : null}
          <MaterialStudy />
          <ContactCTA />
        </main>
        <Footer />
        <FloatingControls />
      </div>
    </>
  )
}
