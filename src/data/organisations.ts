export type OrganisationCategory = 'client' | 'partner'

export type ProfileOrganisation = {
  name: string
  logo: string
  srcSet?: string
  sizes?: string
  width?: number
  height?: number
  mark: 'wide' | 'square' | 'compact'
  category: OrganisationCategory
}

export const specialPartner = {
  name: { en: 'El Madina Consulting', ar: 'المدينة للاستشارات الهندسية' },
  logo: '/assets/special-partners/el-madina-consulting.svg',
  alt: {
    en: 'El Madina Engineering Consulting official logo',
    ar: 'الشعار الرسمي للمدينة للاستشارات الهندسية',
  },
  width: 244,
  height: 214,
} as const

export const clientOrganisations: readonly ProfileOrganisation[] = [
  {
    name: 'Arabian Construction Co. (ACC)',
    logo: '/assets/clients/acc-640.webp',
    srcSet: '/assets/clients/acc-320.webp 320w, /assets/clients/acc-640.webp 640w',
    sizes: '(max-width: 767px) 176px, 240px',
    width: 640,
    height: 480,
    mark: 'wide',
    category: 'client',
  },
  {
    name: 'GAMA Construction',
    logo: '/assets/clients/gama-231.webp',
    srcSet: '/assets/clients/gama-160.webp 160w, /assets/clients/gama-231.webp 231w',
    sizes: '(max-width: 767px) 176px, 231px',
    width: 231,
    height: 70,
    mark: 'wide',
    category: 'client',
  },
  { name: 'Hampikian', logo: '/assets/clients/hampikian.webp', mark: 'compact', category: 'client' },
  { name: 'Megawra – Built Environment Collective', logo: '/assets/clients/megawra.webp', mark: 'square', category: 'client' },
  { name: 'ROWAD Modern Engineering', logo: '/assets/clients/rowad-640.webp', srcSet: '/assets/clients/rowad-320.webp 320w, /assets/clients/rowad-640.webp 640w', sizes: '(max-width: 767px) 176px, 240px', width: 640, height: 221, mark: 'wide', category: 'client' },
  { name: 'CSCEC', logo: '/assets/clients/CSCEC.webp', mark: 'square', category: 'client' },
  { name: 'Egyptian Heritage Rescue Foundation', logo: '/assets/clients/egyptian-heritage-rescue-foundation.webp', mark: 'square', category: 'client' },
  { name: 'Wajha', logo: '/assets/clients/wajha-640.webp', srcSet: '/assets/clients/wajha-320.webp 320w, /assets/clients/wajha-640.webp 640w', sizes: '(max-width: 767px) 176px, 240px', width: 640, height: 212, mark: 'wide', category: 'client' },
]

export const partnerOrganisations: readonly ProfileOrganisation[] = [
  { name: 'ABT', logo: '/assets/clients/abt-640.webp', srcSet: '/assets/clients/abt-320.webp 320w, /assets/clients/abt-640.webp 640w', sizes: '(max-width: 767px) 176px, 240px', width: 640, height: 390, mark: 'compact', category: 'partner' },
  { name: 'The Stone Shop', logo: '/assets/clients/the-stone-shop-640.webp', srcSet: '/assets/clients/the-stone-shop-320.webp 320w, /assets/clients/the-stone-shop-640.webp 640w', sizes: '(max-width: 767px) 176px, 240px', width: 640, height: 132, mark: 'wide', category: 'partner' },
]

export const allOrganisations = [...clientOrganisations, ...partnerOrganisations] as const
