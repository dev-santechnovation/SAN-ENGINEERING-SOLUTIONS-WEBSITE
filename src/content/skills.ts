/**
 * Skills SAN hires for, from the company's skill sheet.
 * Each entry is [full name, short name for the orbit bubble]. Tiers: core = the sheet's "Vannila" column.
 * The IT and semiconductor roles from the old flat list were merged in; their tiers are not from the sheet.
 */
export type SkillEntry = readonly [name: string, short: string]
export interface SkillGroup {
  id: 'mechanical' | 'it' | 'electrical'
  label: string
  core: readonly SkillEntry[]
  niche: readonly SkillEntry[]
  superNiche: readonly SkillEntry[]
}

export const skillGroups: readonly SkillGroup[] = [
  {
    id: 'mechanical',
    label: 'Mechanical',
    core: [
      ['CATIA Harness', 'Harness'], ['Harness 2D Design', '2D Harn.'], ['CATIA Exterior & Interior', 'Ext / Int'], ['Trims', 'Trims'],
      ['Mechanical Design Engineer (Creo, CATIA, NX, SolidWorks)', 'Design'], ['BIW', 'BIW'], ['Manufacturing Engineer', 'Mfg'],
      ['Mechanical Engineer – NPD', 'NPD'], ['Tool & Fixture Design Engineer for Manufacturing', 'Tooling'],
    ],
    niche: [
      ['NPD – Medical', 'Medical'], ['Schematic Design', 'Schematic'], ['Capital XC', 'XC'], ['CAD Customization', 'CAD API'], ['CAE, FEA, CFD', 'CAE'],
      ['Project Manager', 'PM'], ['Safety Engineer', 'Safety'], ['Aerospace Design Engineer', 'Aero'], ['Sourcing Engineer', 'Sourcing'],
      ['Semiconductor Design Engineer', 'Semicon'], ['Offshore Structural Engineer', 'Offshore'],
    ],
    superNiche: [['Oil & Gas', 'Oil & Gas'], ['CREO Schematics', 'Creo'], ['Aero Engine Component Design Engineer', 'Engine'], ['Lead Stress Engineer', 'Stress']],
  },
  {
    id: 'it',
    label: 'IT',
    core: [
      ['Android Testing', 'Android'], ['SAP', 'SAP'], ['Java Developer', 'Java'], ['Full Stack Developer', 'Full stack'], ['GUI Developer', 'GUI'],
      ['Python Developer', 'Python'], ['Selenium Engineer', 'Selenium'], ['Front End React JS Developer', 'React'], ['AWS', 'AWS'], ['C#, .NET', '.NET'],
      ['DevOps', 'DevOps'], ['MEAN Stack', 'MEAN'], ['Manual & Automation Testing', 'QA'], ['Data Science', 'Data Sci'], ['Mobile Technologies', 'Mobile Tech'], ['Unix / Linux / Solaris / AIX / Windows Admin', 'Sys Admin'], ['Database & Storage Admin', 'DB Admin'], ['Perl / Shell / Python Scripting', 'Scripting'], ['Cyber Security, Cloud & Networking', 'Security'], ['Service Desk / Desktop Support', 'Support'], ['WebLogic / WebSphere / Tomcat / Apache', 'App Server'], ['Technical Writer', 'Writer'],
    ],
    niche: [
      ['Windows + VMware Admin', 'VMware'], ['Mobile Automation', 'Mobile'], ['Azure Developer', 'Azure'], ['QT, QML', 'QT'], ['Device Side Developer', 'Device'],
      ['NetApp Storage Admin', 'NetApp'], ['UI/UX Developer', 'UI/UX'], ['WAS Admin', 'WAS'], ['Retail POS Technical Admin', 'POS'], ['Pega Developer', 'Pega'],
      ['Spring Boot Security', 'Spring'], ['Java AWS Lead', 'Java AWS'], ['Cloud Architect', 'Cloud'], ['Cameo Modeling Engineer', 'Cameo'],
      ['Terraform Developer', 'Terraform'], ['Business Intelligence Analyst', 'BI'],
      ['Analytics (Azure, AWS)', 'Analytics'], ['SAP ABAP', 'ABAP'], ['SAP MM / SD / FICO / BW', 'SAP Func.'], ['SAP Admin / Basis / NetWeaver', 'Basis'], ['Oracle E-Business Suite', 'Oracle EBS'], ['Oracle BPM / ESB / SOA / Fusion', 'Fusion'], ['Cramer / Silk Testing', 'Silk'], ['Mainframe', 'Mainframe'], ['Tibco', 'Tibco'],
    ],
    superNiche: [['Teradata Developer', 'Teradata']],
  },
  {
    id: 'electrical',
    label: 'Electrical',
    core: [
      ['Embedded Testing', 'Emb. Test'], ['Embedded C, C++ Developer', 'C / C++'], ['V&V', 'V&V'], ['MBD', 'MBD'], ['Functional Safety', 'FuSa'],
      ['MATLAB', 'MATLAB'], ['System Testing', 'System'], ['Electrical Component Package', 'Package'], ['Unit Testing', 'Unit'],
      ['Power Electronics', 'Power'], ['PCB', 'PCB'], ['Analog & Digital', 'Analog'], ['Automation Testing', 'Auto Test'], ['Hardware Engineer', 'Hardware'],
    ],
    niche: [['Sourcing Engineer', 'Sourcing'], ['Firmware Engineer', 'Firmware'], ['Test Engineer – BCM & ECU', 'ECU'], ['SIL / MIL Testing', 'SIL / MIL'],
      ['Physical Design Engineer', 'Physical'], ['Analog Layout Engineer', 'Layout'], ['Analog Mixed-Signal Engineer', 'AMS'], ['RTL / ASIC Design Engineer', 'RTL'], ['SoC & IP Verification', 'SoC'], ['Memory Layout Engineer', 'Memory'], ['Product Validation Engineer', 'Validation']],
    superNiche: [
      ['HIL Testing', 'HIL'], ['EE Architecture', 'EE Arch'], ['AUTOSAR Developer', 'AUTOSAR'], ['Vehicle Application Engineer', 'Vehicle'],
      ['Embedded Firmware Validation Engineer', 'FW Valid.'],
    ],
  },
]

export const TIERS = [
  { key: 'core', label: 'Core' },
  { key: 'niche', label: 'Niche' },
  { key: 'superNiche', label: 'Super niche' },
] as const

export const skillCount = skillGroups.reduce((n, g) => n + g.core.length + g.niche.length + g.superNiche.length, 0)
