import { portfolioProjects } from '../data/portfolio'

const serviceSlugs = ['construction', 'restoration', 'residential-fit-out', 'retail-fit-out']

/** Earlier service URLs that are still linked or indexed; each gets a static redirect page. */
export const redirectedRoutes = (['en', 'ar'] as const).flatMap((locale) => [
  { from: `/${locale}/services/renovation/`, to: `/${locale}/services/residential-fit-out/` },
  { from: `/${locale}/services/fit-out/`, to: `/${locale}/services/retail-fit-out/` },
])

export const staticRoutePaths = [
  ...(['en', 'ar'] as const).flatMap((locale) => [
    `/${locale}/`, `/${locale}/about/`, `/${locale}/services/`, `/${locale}/projects/`, `/${locale}/clients/`,
    `/${locale}/contact/`, `/${locale}/privacy/`,
    ...serviceSlugs.map((slug) => `/${locale}/services/${slug}/`),
    ...portfolioProjects.map(({ slug }) => `/${locale}/projects/${slug}/`),
  ]),
]

const indexableBasePages = ['', 'about/', 'services/', 'projects/', 'clients/', 'contact/', 'privacy/']
const indexableProjects = portfolioProjects.filter((project) => project.state === 'published')

export const indexableRoutePaths = [
  ...(['en', 'ar'] as const).flatMap((locale) => [
    ...indexableBasePages.map((page) => `/${locale}/${page}`),
    ...serviceSlugs.map((slug) => `/${locale}/services/${slug}/`),
    ...indexableProjects
      .filter((project) => locale === 'en' || project.hasApprovedArabic)
      .map(({ slug }) => `/${locale}/projects/${slug}/`),
  ]),
]
