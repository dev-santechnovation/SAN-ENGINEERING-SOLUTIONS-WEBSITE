export const company = {
  name: 'SAN Engineering Solutions',
  tagline: 'Building a brighter future through engineering excellence',
  url: 'https://www.sanengineeringsolutions.com',
  email: 'info@santechnovation.com',
  phones: ['+91 74181 69679', '+91 95001 73908'],
  gstin: '33BGLPS7462J1ZT',
  hours: '9:30 AM – 6:30 PM (Monday – Saturday)',
  offices: [
    {
      city: 'Coimbatore',
      street: 'No. 814/4, Kathir IT Park, Kathir Institution Campus, Neelambur',
      locality: 'Coimbatore',
      postalCode: '641062',
      lines: 'No. 814/4, Kathir IT Park, Kathir Institution Campus, Neelambur, Coimbatore 641 062',
    },
    {
      city: 'Erode',
      street: '2nd Floor, VSM Complex, Near Anna Statue, Kanjikovil Road',
      locality: 'Perundurai, Erode',
      postalCode: '638052',
      lines: '2nd Floor, VSM Complex, Near Anna Statue, Kanjikovil Road, Perundurai, Erode 638 052',
    },
  ],
} as const

export const nav = [
  { label: 'Engineering', to: '/engineering-services' },
  { label: 'Staffing', to: '/staffing-solutions' },
  { label: 'Training', to: '/training-services' },
  { label: 'Industries', to: '/industries' },
  { label: 'About', to: '/about-us' },
  { label: 'Careers', to: '/careers' },
  { label: 'Contact', to: '/contact-us' },
] as const

export const primaryCta = { label: 'Contact us', to: '/contact-us' } as const
