/**
 * Skills SAN hires for, from the company's skill sheet.
 * Each entry is [full name, short name for the orbit bubble]. Tiers: core = the sheet's "Vannila" column.
 * Some roles were added or moved between tiers so every column is the same length (rows of 4 on the page).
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
      ['Mechanical Design Engineer (Creo, CATIA, NX, SolidWorks)', 'Design'], ['BIW', 'BIW'], ['Manufacturing Engineer', 'Mfg'], ['Mechanical Engineer – NPD', 'NPD'],
      ['Tool & Fixture Design Engineer for Manufacturing', 'Tooling'], ['Sheet Metal Design Engineer', 'Sheet'], ['Plastic Design Engineer', 'Plastic'], ['CNC Programmer', 'CNC'],
    ],
    niche: [
      ['NPD – Medical', 'Medical'], ['Schematic Design', 'Schematic'], ['Capital XC', 'XC'], ['CAD Customization', 'CAD API'],
      ['CAE, FEA, CFD', 'CAE'], ['Project Manager', 'PM'], ['Safety Engineer', 'Safety'], ['Aerospace Design Engineer', 'Aero'],
      ['Sourcing Engineer', 'Sourcing'], ['Semiconductor Design Engineer', 'Semicon'], ['Offshore Structural Engineer', 'Offshore'], ['GD&T / Tolerance Stack-up Engineer', 'GD&T'],
    ],
    superNiche: [
      ['Oil & Gas', 'Oil & Gas'], ['CREO Schematics', 'Creo'], ['Aero Engine Component Design Engineer', 'Engine'], ['Lead Stress Engineer', 'Stress'],
      ['NVH Analysis Engineer', 'NVH'], ['Crash Analysis Engineer', 'Crash'], ['Composite Design Engineer', 'Composite'], ['Hydraulics System Design Engineer', 'Hydraulic'],
      ['Piping Stress Analysis Engineer', 'Piping'], ['Powertrain Design Engineer', 'Powertrain'], ['Aerostructures Design Engineer', 'Airframe'], ['Thermal & CFD Specialist', 'Thermal'],
    ],
  },
  {
    id: 'it',
    label: 'IT',
    core: [
      ['Android Testing', 'Android'], ['SAP', 'SAP'], ['Java Developer', 'Java'], ['Full Stack Developer', 'Full stack'],
      ['GUI Developer', 'GUI'], ['Python Developer', 'Python'], ['Selenium Engineer', 'Selenium'], ['Front End React JS Developer', 'React'],
      ['AWS', 'AWS'], ['C#, .NET', '.NET'], ['DevOps', 'DevOps'], ['MEAN Stack', 'MEAN'],
      ['Manual & Automation Testing', 'QA'], ['Data Science', 'Data Sci'], ['Mobile Technologies', 'Mobile Tech'], ['Service Desk / Desktop Support', 'Support'],
    ],
    niche: [
      ['Windows + VMware Admin', 'VMware'], ['Mobile Automation', 'Mobile'], ['Azure Developer', 'Azure'], ['QT, QML', 'QT'],
      ['Device Side Developer', 'Device'], ['UI/UX Developer', 'UI/UX'], ['Spring Boot Security', 'Spring'], ['Business Intelligence Analyst', 'BI'],
      ['Analytics (Azure, AWS)', 'Analytics'], ['SAP MM / SD / FICO / BW', 'SAP Func.'], ['Unix / Linux / Solaris / AIX / Windows Admin', 'Sys Admin'], ['Database & Storage Admin', 'DB Admin'],
      ['Perl / Shell / Python Scripting', 'Scripting'], ['Cyber Security, Cloud & Networking', 'Security'], ['WebLogic / WebSphere / Tomcat / Apache', 'App Server'], ['Technical Writer', 'Writer'],
    ],
    superNiche: [
      ['Teradata Developer', 'Teradata'], ['NetApp Storage Admin', 'NetApp'], ['WAS Admin', 'WAS'], ['Retail POS Technical Admin', 'POS'],
      ['Pega Developer', 'Pega'], ['Java AWS Lead', 'Java AWS'], ['Cloud Architect', 'Cloud'], ['Cameo Modeling Engineer', 'Cameo'],
      ['Terraform Developer', 'Terraform'], ['SAP ABAP', 'ABAP'], ['SAP Admin / Basis / NetWeaver', 'Basis'], ['Oracle E-Business Suite', 'Oracle EBS'],
      ['Oracle BPM / ESB / SOA / Fusion', 'Fusion'], ['Cramer / Silk Testing', 'Silk'], ['Mainframe', 'Mainframe'], ['Tibco', 'Tibco'],
    ],
  },
  {
    id: 'electrical',
    label: 'Electrical',
    core: [
      ['Embedded Testing', 'Emb. Test'], ['Embedded C, C++ Developer', 'C / C++'], ['V&V', 'V&V'], ['MBD', 'MBD'],
      ['Functional Safety', 'FuSa'], ['MATLAB', 'MATLAB'], ['System Testing', 'System'], ['Electrical Component Package', 'Package'],
      ['Unit Testing', 'Unit'], ['Power Electronics', 'Power'], ['PCB', 'PCB'], ['Analog & Digital', 'Analog'],
    ],
    niche: [
      ['Sourcing Engineer', 'Sourcing'], ['Firmware Engineer', 'Firmware'], ['Test Engineer – BCM & ECU', 'ECU'], ['SIL / MIL Testing', 'SIL / MIL'],
      ['Physical Design Engineer', 'Physical'], ['Analog Layout Engineer', 'Layout'], ['Analog Mixed-Signal Engineer', 'AMS'], ['RTL / ASIC Design Engineer', 'RTL'],
      ['SoC & IP Verification', 'SoC'], ['Memory Layout Engineer', 'Memory'], ['Automation Testing', 'Auto Test'], ['Hardware Engineer', 'Hardware'],
    ],
    superNiche: [
      ['HIL Testing', 'HIL'], ['EE Architecture', 'EE Arch'], ['AUTOSAR Developer', 'AUTOSAR'], ['Vehicle Application Engineer', 'Vehicle'],
      ['Embedded Firmware Validation Engineer', 'FW Valid.'], ['Product Validation Engineer', 'Validation'], ['ADAS Validation Engineer', 'ADAS'], ['Battery Management System Engineer', 'BMS'],
      ['EMI / EMC Design Engineer', 'EMC'], ['Motor Control Engineer', 'Motor'], ['FPGA Design Engineer', 'FPGA'], ['Automotive Cybersecurity Engineer', 'Cyber'],
    ],
  },
]

export const TIERS = [
  { key: 'core', label: 'Core' },
  { key: 'niche', label: 'Niche' },
  { key: 'superNiche', label: 'Super niche' },
] as const

export const skillCount = skillGroups.reduce((n, g) => n + g.core.length + g.niche.length + g.superNiche.length, 0)
