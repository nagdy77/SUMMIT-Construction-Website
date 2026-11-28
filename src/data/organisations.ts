export type OrganisationCategory = 'client' | 'partner'

export type ProfileOrganisation = {
  name: string
  logo: string
  mark: 'wide' | 'square' | 'compact'
  category: OrganisationCategory
}

export const clientOrganisations: readonly ProfileOrganisation[] = [
  { name: 'Arabian Construction Co. (ACC)', logo: '/assets/clients/acc.webp', mark: 'wide', category: 'client' },
  { name: 'GAMA Construction', logo: '/assets/clients/gama.webp', mark: 'wide', category: 'client' },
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
