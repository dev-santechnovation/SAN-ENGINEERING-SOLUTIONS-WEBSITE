/**
 * Official client logo registry and alias resolver.
 * Logos are trademarks of their respective owners and are used only
 * to identify SAN Engineering Solutions' clients.
 * Attribution / sources: public/logos/CREDITS.txt
 */
export interface ClientLogoEntry {
  src: string
  /** True for icon-only marks that should render beside the company name. */
  withLabel?: boolean
  /** Optional custom short display label when paired with an icon mark. */
  label?: string
  /** Source artwork is white-on-transparent: render dark so it shows on light tiles. */
  darken?: boolean
}

export const clientLogoEntries: Record<string, ClientLogoEntry> = {
  'HCL Technologies': { src: '/logos/hcl-technologies.svg' },
  Cyient: { src: '/logos/cyient.jpg' },
  'TATA Technologies': { src: '/logos/tata-technologies.png' },
  'Tech Mahindra': { src: '/logos/tech-mahindra.svg' },
  Mahindra: { src: '/logos/mahindra.svg' },
  'Caresoft Global': { src: '/logos/caresoft-global.svg' },
  'CNH Industrial': { src: '/logos/cnh-industrial.svg' },
  'Bull Machines': { src: '/logos/bull-machines.png' },
  'TATA Motors': { src: '/logos/tata-motors.svg' },
  'TATA Autocomp': { src: '/logos/tata-autocomp.svg', darken: true },
  LTTS: { src: '/logos/ltts.png' },
  Deloitte: { src: '/logos/deloitte.svg' },
  ARi: { src: '/logos/ari.png', withLabel: true, label: 'ARi' },
  Satven: { src: '/logos/satven.png' },
  Motherson: { src: '/logos/motherson.png', withLabel: true, label: 'Motherson' },
  'Hinduja Tech': { src: '/logos/hinduja-tech.png', withLabel: true, label: 'Hinduja Tech' },
  AXISCADES: { src: '/logos/axiscades.png', withLabel: true, label: 'AXISCADES' },
  TAFE: { src: '/logos/tafe.webp' },
  'Onward Technologies': { src: '/logos/onward-technologies.png' },
  'Quest Global': { src: '/logos/quest-global.png' },
  GGS: { src: '/logos/ggs.png' },
  EPCOGEN: { src: '/logos/epcogen.webp' },
}

/** Flat map kept for backwards compatibility with existing imports. */
export const clientLogos: Record<string, string> = Object.fromEntries(
  Object.entries(clientLogoEntries).map(([k, v]) => [k, v.src]),
)

const ALIAS_RULES: Array<[RegExp, string]> = [
  [/^hcl\b/i, 'HCL Technologies'],
  [/cyient/i, 'Cyient'],
  [/tata\s*tech/i, 'TATA Technologies'],
  [/tata\s*auto/i, 'TATA Autocomp'],
  [/tata\s*motors/i, 'TATA Motors'],
  [/tech\s*mahindra/i, 'Tech Mahindra'],
  [/\bmahindra\b/i, 'Mahindra'],
  [/caresoft/i, 'Caresoft Global'],
  [/cnh/i, 'CNH Industrial'],
  [/bull\s*machines/i, 'Bull Machines'],
  [/\bltts\b|l&t\s*tech/i, 'LTTS'],
  [/deloitte/i, 'Deloitte'],
  [/^ari\b/i, 'ARi'],
  [/satven|satyam\s*venture/i, 'Satven'],
  [/motherson/i, 'Motherson'],
  [/hinduja/i, 'Hinduja Tech'],
  [/axiscades/i, 'AXISCADES'],
  [/\btafe\b/i, 'TAFE'],
  [/onward/i, 'Onward Technologies'],
  [/quest\s*global/i, 'Quest Global'],
  [/\bggs\b/i, 'GGS'],
  [/epcogen/i, 'EPCOGEN'],
]

export function getClientLogo(name: string | undefined | null): ClientLogoEntry | null {
  if (!name) return null
  if (clientLogoEntries[name]) return clientLogoEntries[name]
  const trimmed = name.trim()
  for (const [pattern, key] of ALIAS_RULES) {
    if (pattern.test(trimmed)) return clientLogoEntries[key] ?? null
  }
  return null
}
