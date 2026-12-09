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
  { name: 'Megawera', logo: '/assets/clients/Megawera.webp', mark: 'square', category: 'client' },
  { name: 'ROWAD Modern Engineering', logo: '/assets/clients/rowad.webp', mark: 'wide', category: 'client' },
  { name: 'CSCEC', logo: '/assets/clients/CSCEC.webp', mark: 'square', category: 'client' },
  { name: 'Egyptian Heritage Rescue Foundation', logo: '/assets/clients/egyptian-heritage-rescue-foundation.webp', mark: 'square', category: 'client' },
  { name: 'Wajha', logo: '/assets/clients/WAJHA.webp', mark: 'wide', category: 'client' },
]

export const partnerOrganisations: readonly ProfileOrganisation[] = [
  { name: 'ABT', logo: '/assets/clients/abt.webp', mark: 'compact', category: 'partner' },
  { name: 'The Stone Shop', logo: '/assets/clients/the-stone-shop.webp', mark: 'wide', category: 'partner' },
]

export const allOrganisations = [...clientOrganisations, ...partnerOrganisations] as const
