import { skillIcon } from './skillIcons'

/** Product logos (public/logos/tech) for skills that name a product, keyed by short name. */
const LOGOS: Record<string, string> = {
  Android: 'android', SAP: 'sap', Java: 'java', Python: 'python', Selenium: 'selenium', React: 'react', AWS: 'aws', 'Java AWS': 'aws', '.NET': 'dotnet',
  VMware: 'vmware', Azure: 'azure', QT: 'qt', NetApp: 'netapp', Spring: 'spring', Terraform: 'terraform', Teradata: 'teradata', 'C / C++': 'cplusplus',
  MATLAB: 'matlab', Harness: 'dassault', 'Ext / Int': 'dassault', Cameo: 'dassault', XC: 'siemens',
}

/** The product's own logo where there is one, otherwise a coloured badge. */
export function SkillMark({ short, className }: { short: string; className: string }) {
  if (LOGOS[short]) return <img src={`/logos/tech/${LOGOS[short]}.svg`} alt="" className={`object-contain ${className}`} />
  const [Icon, color] = skillIcon(short)
  // no product behind this skill: an app-style badge, so it sits well beside the real logos
  return (
    <span aria-hidden="true" className={`grid place-items-center rounded-[28%] ${className}`} style={{ background: `linear-gradient(140deg, ${color}bb, ${color})`, boxShadow: `0 6px 14px -6px ${color}` }}>
      <Icon className="h-[62%] w-[62%] text-white" strokeWidth={2} />
    </span>
  )
}
