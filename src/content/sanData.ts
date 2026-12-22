/**
 * Consolidated verified company data from SAN Engineering Solutions'
 * official Website Content Document (34p), Brochure (10p), ODC Deck (16s),
 * and Staffing/Recruitment Decks (7s & 18s).
 */

export const facilityCities = ['Perundurai', 'Coimbatore'] as const

export const sanGroupTimeline = [
  {
    year: '2017',
    name: 'SAN Engineering Solutions',
    summary: 'Partnered with Caresoft Global to establish an Offshore Development Centre for CNHi product design.',
    detail: 'Scaled rapidly across 20+ MNCs offering Permanent, Contract, and Contract-to-Hire staffing plus engineering services.',
  },
  {
    year: '2022',
    name: 'SAN Technovation Pvt Ltd',
    summary: 'Expanded into Embedded Systems, PCB Design, VLSI, Full Stack IT, and Data Science.',
    detail: 'Delivering hands-on college programs and transitioning toward product-based engineering solutions.',
  },
  {
    year: '2024',
    name: 'SAN Planners & Building Designs',
    summary: 'Entered civil and urban infrastructure engineering services.',
    detail: '100+ projects delivered spanning plan approvals, architectural 3D design, structural analysis, and Single Window Portal approvals.',
  },
] as const

export const keyMetrics = [
  { value: '2017', label: 'Established in' },
  { value: '150+', label: 'Recruiters PAN India' },
  { value: '3.2L+', label: 'Career Connect AI profiles' },
  { value: '257', label: 'Company strength (2023*)' },
  { value: '2 hrs', label: 'Basic skillset TAT' },
] as const

export interface ClientDeployment {
  client: string
  since: string
  tp: string
  ft: string
  sector: 'engineering' | 'it-global'
}

// Primary source: 34-page Website Content Document.
export const clientDeployments: readonly ClientDeployment[] = [
  { client: 'HCL Technologies', since: '2017', tp: '100+', ft: '220+', sector: 'it-global' },
  { client: 'Caresoft Global', since: '2017', tp: '70+', ft: '22+', sector: 'engineering' },
  { client: 'Tech Mahindra', since: '2022', tp: '15+', ft: '200+', sector: 'it-global' },
  { client: 'Axiscades Technologies', since: '2022', tp: '10+', ft: '170+', sector: 'engineering' },
  { client: 'Cyient Limited', since: '2023', tp: '45+', ft: '120+', sector: 'engineering' },
  { client: 'TATA Technologies', since: '2023', tp: '50+', ft: '62+', sector: 'engineering' },
  { client: 'Bull Machines (OEM)', since: '2024', tp: '40+', ft: '52+', sector: 'engineering' },
  { client: 'LTTS', since: '2024', tp: '20+', ft: '30+', sector: 'engineering' },
  { client: 'TATA Autocomp System', since: '2025', tp: '10+', ft: '20+', sector: 'engineering' },
  { client: 'Quest Global', since: '2023', tp: '—', ft: '20+', sector: 'engineering' },
  { client: 'Motherson', since: '2023', tp: '—', ft: '20+', sector: 'engineering' },
  { client: 'Hinduja Groups', since: '2023', tp: '—', ft: '15+', sector: 'it-global' },
  { client: 'EPCOGEN Private Limited', since: '2025', tp: '—', ft: '15+', sector: 'engineering' },
]

export const allClientNames = [
  'HCL Technologies',
  'Cyient',
  'TATA Technologies',
  'Tech Mahindra',
  'Mahindra',
  'Caresoft Global',
  'CNH Industrial',
  'Bull Machines',
  'TATA Motors',
  'TATA Autocomp',
  'LTTS',
  'Deloitte',
  'ARi',
  'Satven',
  'Motherson',
  'Hinduja Tech',
  'AXISCADES',
  'TAFE',
  'Onward Technologies',
  'Quest Global',
  'idc Engineering',
  'GGS',
  'EPCOGEN',
] as const

export const engineeringValueChain = [
  { name: 'Mechanical Engineering', phase: 'Design', detail: 'Concept design, 3D CAD modelling, detailing, sheet metal, castings, plastics & GD&T.' },
  { name: 'Embedded SW & HW', phase: 'Design', detail: 'Firmware, hardware engineering, PCB design, AUTOSAR, ADAS & application software.' },
  { name: 'Digitization & Automation', phase: 'Development', detail: 'Design automation, IoT analytics, AI, advanced analytics & legacy digitization.' },
  { name: 'System Integration', phase: 'Development', detail: 'Harness layout, mechanical & electrical routing, plumbing, tubing & validation.' },
  { name: 'Test Solutions', phase: 'Development', detail: 'Linear/non-linear FEA, CFD, thermal coupled analysis, MBD & simulators.' },
  { name: 'Manufacturing Engineering', phase: 'Lifecycle', detail: 'Virtual manufacturing, facility layout, tool & mold design, NC/CNC & SCM.' },
  { name: 'Technical Publication', phase: 'Lifecycle', detail: 'Multi-view assembly manuals, macro-automated publishing, parts catalogs & SOPs.' },
] as const

export const milestonesByYear = [
  {
    year: '2017',
    title: 'Early Client Partnerships',
    clients: ['HCL Technologies', 'Caresoft Global'],
    note: 'Established our CNHi Offshore Delivery Centre engagement and began long-term technical staffing delivery.',
  },
  {
    year: '2022',
    title: 'Expanding Our Client Network',
    clients: ['Tech Mahindra', 'Axiscades Technologies Pvt. Ltd.'],
    note: 'Scaled IT, engineering, and permanent/third-party hiring across tier-1 technology providers.',
  },
  {
    year: '2023',
    title: 'Strengthening Industry Partnerships',
    clients: ['Cyient Limited', 'Quest Global Engineering Service', 'TATA Technologies', 'Hinduja Groups'],
    note: 'Deepened footprint across aerospace, automotive, embedded, and enterprise technology hiring.',
  },
  {
    year: '2024',
    title: 'Extending Deployment Support',
    clients: ['LTTS', 'Bull Machines (OEM)'],
    note: 'Direct OEM and engineering R&D expansion alongside construction and heavy-machinery programs.',
  },
  {
    year: '2025',
    title: 'Continuing Our Growth',
    clients: ['TATA Autocomp System Limited', 'EPCOGEN Private Limited'],
    note: 'New strategic partnerships across automotive systems and industrial energy engineering.',
  },
] as const

export const staffingModels = [
  {
    id: 'permanent',
    name: 'Permanent Staffing',
    subtitle: 'The right talent for long-term growth',
    description:
      'We recruit qualified professionals for permanent positions across engineering, technology, and specialized business functions — aligned with role requirements, competencies, and organizational fit.',
    bestFor: 'Building core long-term engineering and IT teams',
  },
  {
    id: 'contract',
    name: 'Contract Staffing',
    subtitle: 'Flexible workforce support for project demands',
    description:
      'Deploy skilled professionals for temporary, project-based, and defined-duration engagements so teams hit delivery schedules without fixed headcount overhead.',
    bestFor: 'Short-term ramps, peak loads, and defined project windows',
  },
  {
    id: 'c2h',
    name: 'Contract-to-Hire',
    subtitle: 'Evaluate talent before committing long-term',
    description:
      'Engage professionals on a contractual basis with the option to transition into permanent employment after verifying performance, technical fit, and collaboration.',
    bestFor: 'Critical hires where hands-on evaluation reduces risk',
  },
  {
    id: 'odc',
    name: 'Offshore Development Teams',
    subtitle: 'Dedicated technical resources for project execution',
    description:
      'Build dedicated offshore teams across software, mechanical design, wiring harness, hydraulics, and technical publication aligned directly with project scope and delivery milestones.',
    bestFor: 'Ongoing R&D, CAD/CAE production, and extended engineering centres',
  },
  {
    id: 'rpo',
    name: 'Recruitment Process Outsourcing (RPO)',
    subtitle: 'Structured hiring operations at scale',
    description:
      'Dedicated talent acquisition specialists manage sourcing, preliminary screening, technical coordination, and onboarding workflows aligned with your hiring priorities.',
    bestFor: 'High-volume, recurring multi-domain technical hiring',
  },
  {
    id: 'htd',
    name: 'Hire – Train – Deploy',
    subtitle: 'Ready-to-deploy resources through training programs',
    description:
      'We hire, train and certify candidates on the exact tools your project needs, so qualified engineers join your team ready to deliver from day one.',
    bestFor: 'Projects that need job-ready engineers on specific tools and skills',
  },
] as const

export const deliveryCapabilities = [
  { value: '150+', label: 'Recruiters PAN India' },
  { value: '3–10 days', label: 'Turnaround time' },
  { value: '100+', label: 'Skills hired for' },
] as const

export const itSkills = [
  'Full stack / DevOps', '.NET / Java', 'MEAN stack', 'Analytics (Azure, AWS)', 'UI/UX design', 'Manual & automation testing',
  'Data science', 'Python', 'C / C++', 'SAP ABAP', 'SAP MM/SD/FICO/BW', 'SAP Admin / Basis / NetWeaver',
  'Oracle E-Business Suite', 'Oracle BPM/ESB/SOA/Fusion', 'Physical design engineer', 'Analog layout engineer',
  'Analog mixed-signal engineer', 'RTL / ASIC design engineer', 'SoC & IP verification', 'PCB design engineer',
  'Memory layout engineer', 'Product validation engineer', 'Technical writer', 'Mobile technologies',
  'Unix / Linux / Solaris / AIX / Windows admin', 'Database & storage admin', 'Selenium / Cramer / Silk testing',
  'Perl / Shell / Python scripting', 'Cyber security, cloud & networking', 'Mainframe', 'Service desk / desktop support',
  'WebLogic / WebSphere / Tomcat / Apache', 'Tibco', 'Pega',
] as const

export const deliveryNote =
  'Strong presence in IT services, tech products, BFSI, retail, healthcare and mechanical domains, with sourcing teams across Tamil Nadu reaching talent in Tier II and Tier III towns.'

export const recruitmentInfrastructure = [
  {
    title: '150+ Recruiters PAN India',
    detail: 'Dedicated recruiters operating across Perundurai and Coimbatore, including 15+ specialists focused purely on Automotive, Mechanical, and Oil & Gas demands.',
  },
  {
    title: 'In-House Training Division',
    detail: 'Pulls graduates from NAAC-accredited institutions and moulds bench resources on exact client CAD, CAE, embedded, and software tools before deployment.',
  },
  {
    title: 'Career Connect AI Database',
    detail: 'Proprietary candidate database holding over 3.2 lakh profiles across Mechanical Engineering, IT, Embedded Systems, SAP, and Infrastructure domains.',
  },
  {
    title: 'In-House ATS & TAG Network',
    detail: 'Structured Applicant Tracking System for real-time status tracking, paired with our Talent Acquisition Group referral network and LinkedIn, Naukri, Shine, and Indeed.',
  },
] as const

export const recruitmentPhases = [
  {
    phase: 'Phase I',
    title: 'Requirement Gathering & Job Understanding',
    summary: 'Deep alignment on job description, qualifications, tools, location, and CTC before sourcing starts.',
    items: [
      'Comprehensive JD review (education, experience, tools, skill sets, location, budget)',
      'Internal stand-up call led by TA Lead to align sourcing specialists',
      'Direct coordination with client SPOC to resolve technical clarifications',
    ],
  },
  {
    phase: 'Phase II',
    title: 'Candidate Sourcing',
    summary: 'Multi-channel identification blending ready bench resources, proprietary data, and external portals.',
    items: [
      'Internal bench resource evaluation & short-term tool upskilling where needed',
      'Targeted search across 3.2 lakh+ Career Connect AI candidate profiles',
      'Parallel sourcing via Naukri, LinkedIn, Indeed, Shine.com, and referral networks',
    ],
  },
  {
    phase: 'Phase III',
    title: 'Candidate Evaluation & Technical Assessment',
    summary: 'Three-tier screening combining HR validation, TA Lead verification, and SME technical evaluation.',
    items: [
      'Preliminary screening call by internal recruitment specialists',
      'TA Lead validation: education, experience, gaps, relocation, CTC, and notice period',
      'Domain Subject Matter Expert (SME) technical screening and skill assessment',
    ],
  },
  {
    phase: 'Phase IV',
    title: 'Client Interview & Onboarding',
    summary: 'Seamless interview coordination, status communication, verification, and joining support.',
    items: [
      'Shortlisted profiles submitted to client SPOC for final interview rounds',
      'Continuous interview status tracking and candidate warm-up communication',
      'Background Verification (BGV) and smooth onboarding completion',
    ],
  },
] as const

export const slaAndTerms = {
  tat: [
    { level: 'Basic', time: 'Within 2 Hours', note: 'Standard engineering, drafting, and IT support roles' },
    { level: 'Advanced', time: 'Within 1 Business Day', note: 'Mid-level domain specialists across CAD, CAE, IT & SAP' },
    { level: 'Pro Advanced', time: 'Within 2 Business Days', note: 'Niche architects, leads, embedded & specialized modules' },
  ],
  replacement: [
    'Free replacement within 10 days if a placed candidate leaves within 90 days of joining due to personal reasons, performance, misconduct, or skill mismatch.',
    'Zero service charge applies to replacement hiring inside the 90-day guarantee window.',
    'Excludes terminations caused by project pre-closure, ramp-down, or reduced project visibility.',
  ],
  payment: [
    'Service charge payout applies when the candidate joins within 30 days (not exceeding 45 days) of offer.',
    'Invoice settlement within 30 days of receipt after applicable TDS deduction as per tax laws.',
    'GST-compliant debit/credit notes are issued for any service adjustments.',
  ],
} as const

export const technicalDomains = [
  {
    id: 'mechanical',
    name: 'Mechanical Engineering',
    intro: 'Core design, product development, manufacturing, and industrial roles across mobility and heavy machinery.',
    sectors: ['Automotive', 'Locomotive', 'Aerospace', 'Oil & Gas', 'Home Appliances'],
    skills: [
      'Mechanical Design Engineering',
      'Creo with Casting & Sheetmetal',
      'Creo with Hydraulics Routing',
      'Creo & CATIA — Wiring Harness',
      'CATIA & NX CAD — Interior & Exterior',
      'CAD / CAE Engineering',
      'Production & Quality Engineering',
      'Piping & Structural Engineering',
    ],
  },
  {
    id: 'it',
    name: 'Information Technology',
    intro: 'Software engineering, enterprise platforms, data engineering, cloud, and cybersecurity specialists.',
    sectors: ['Enterprise Apps', 'Cloud Platforms', 'Data & Analytics'],
    skills: [
      'Software Development (Java, Python, .NET)',
      'Full Stack Development',
      'Software Development — DBS',
      'SQL Developer & Data Factory',
      'Information Architect & Systems Analyst',
      'Cloud Engineering & DevOps',
      'Data Engineering & Analytics',
      'Cybersecurity & IT Networking',
    ],
  },
  {
    id: 'embedded',
    name: 'Embedded Engineering',
    intro: 'Firmware, automotive software, model-based development, and PCB hardware engineers.',
    sectors: ['Automotive Electronics', 'Industrial IoT', 'Avionics'],
    skills: [
      'Embedded C & C++ Developer',
      'AUTOSAR',
      'MBD — Model-Based Development',
      'MATLAB & Simulink',
      'PCB Hardware Design',
      'Firmware & Electronics Engineering',
      'Hardware & Software Testing',
      'System Validation & Verification',
    ],
  },
  {
    id: 'sap',
    name: 'SAP Recruitment',
    intro: 'Functional, technical, implementation, and application-support SAP consultants.',
    sectors: ['ERP Implementation', 'Manufacturing IT', 'Enterprise Finance'],
    skills: [
      'SAP FICO',
      'SAP ABAP Development',
      'SAP HANA',
      'SAP TSM',
      'SAP LLD & CDM',
      'SAP QM',
      'SAP MM / SD & Basis',
      'SAP HCM / SuccessFactors',
    ],
  },
  {
    id: 'infra',
    name: 'IT Infrastructure',
    intro: 'Systems administrators and infrastructure specialists keeping enterprise environments resilient.',
    sectors: ['Data Centres', 'Enterprise Networking', 'Cloud Ops'],
    skills: [
      'Networking & Connectivity',
      'Software Application Administration',
      'Server Administration',
      'Storage Systems Administration',
      'Operating Systems & Support',
    ],
  },
] as const

export const odcCaseStudy = {
  client: 'CNH Industrial (via Caresoft Global)',
  summary:
    'Dedicated Offshore Delivery Centre supporting global agricultural and construction equipment brands including Case IH and New Holland across North America (NAFTA) and Europe/India (EMEA).',
  totalResources: 90,
  regions: [
    { region: 'North America (NAFTA)', sites: ['New Holland', 'Fargo', 'Burge', 'Burlington', 'Liche'] },
    { region: 'Europe & India (EMEA)', sites: ['Zedelgem', 'New Delhi', 'Coex', 'Mount Joy'] },
  ],
  teams: [
    { name: 'IP Scrub (Fluid Conveyance)', count: 30, scope: 'Hydraulic tubes, hose materials, and end-fitting data collection for new model creation.' },
    { name: 'BESS Team', count: 20, scope: 'Large assembly modelling & detailing for agricultural, harvesting, heavy industrial, castings, sheetmetal, and hydraulics.' },
    { name: 'K-Line Team', count: 10, scope: 'Tool design, manufacturing fixtures, and component transport feasibility.' },
    { name: 'Tech Publication Team', count: 10, scope: 'Component publishing across multi-view manuals using macro automation.' },
    { name: 'Labelling Team', count: 10, scope: 'AI image annotation separating grains and waste for smart harvesting machine integration.' },
    { name: 'Electrical Wiring Harness', count: 5, scope: 'Electrical assemblies, harness routing, networking, flattening, and detailing for cabins & harvesters.' },
    { name: 'DFA Lite Team', count: 5, scope: 'Customer-end model modifications, engineering updates, and rejection corrections.' },
  ],
  npdNote: 'NPD & R&D support covers Maxi Cabin, Tele Handler, Smart Skid, and aesthetics of bumpers, canopies, and bonnets from concept to end-product design.',
} as const

export interface ExpandedIndustry {
  slug: string
  name: string
  group: 'mobility' | 'heavy-energy' | 'tech-infra'
  capabilities: string
  summary: string
  skills: readonly string[]
  image: string
  detailLink?: string
}

export const allIndustries: readonly ExpandedIndustry[] = [
  {
    slug: 'automotive',
    name: 'Automotive',
    group: 'mobility',
    capabilities: 'Design, analysis, NPD, telematics, ADAS, AUTOSAR, HMI',
    summary: 'Engineering and recruitment support spanning body-in-white, interiors/exteriors, EV systems, wiring harnesses, and embedded vehicle software.',
    skills: ['Mechanical Engineering', 'Design & Development', 'Modelling & Detailing', 'Wiring Harness', 'CAE Engineering', 'ADAS / AUTOSAR / HMI'],
    image: 'industry-automotive.webp',
  },
  {
    slug: 'aerospace',
    name: 'Aerospace',
    group: 'mobility',
    capabilities: 'Concept design, structures & interior engineering, avionics, manufacturing support',
    summary: 'Precision talent and engineering support across airframe structures, engines, cabin interiors, stress engineering, and avionics.',
    skills: ['Design & Development', 'Modelling & Detailing', 'Wiring Harness', 'CAE Engineering', 'Structural / Stress Analysis', 'Cabin Design'],
    image: 'industry-aerospace.webp',
  },
  {
    slug: 'agriculture-machinery',
    name: 'Agriculture Machinery',
    group: 'mobility',
    capabilities: 'Design, analysis, system integration, hydraulics, pneumatics, attachments',
    summary: 'Supporting tractors, combine harvesters, hydraulic attachments, cabins, and smart agri-equipment through CAD/CAE and dedicated ODC teams.',
    skills: ['Engineering & Technical Design', 'Hydraulics & Pneumatics', 'Cabin & Sheetmetal Assemblies', 'Manufacturing Support'],
    image: 'industry-agriculture-machinery.webp',
  },
  {
    slug: 'locomotives',
    name: 'Locomotives',
    group: 'mobility',
    capabilities: 'Tool design, concept design, analysis, jigs & fixtures, structures & interiors',
    summary: 'Railway engineering and workforce support spanning rolling-stock structures, interiors, tooling, and project execution.',
    skills: ['Concept & Tool Design', 'Jigs & Fixtures', 'Structural Analysis', 'Interior Engineering'],
    image: 'industry-locomotives.webp',
  },
  {
    slug: 'mining-and-construction',
    name: 'Mining & Construction',
    group: 'heavy-energy',
    capabilities: 'Design, analysis, NPD, CPD, vehicle engineering, telematics, fleet management',
    summary: 'Heavy earthmoving, excavation, and autonomous haulage machinery engineering paired with specialized staffing support.',
    skills: ['Subsystem Design', 'Hydraulic Routing', 'Harness Routing', 'CAE & Reverse Engineering'],
    image: 'industry-mining-and-construction.webp',
    detailLink: '/heavy-machinery',
  },
  {
    slug: 'heavy-engineering',
    name: 'Heavy Engineering',
    group: 'heavy-energy',
    capabilities: 'Design, analysis, NPD, CPD, tool design, SPM & industrial machines',
    summary: 'Large-scale industrial equipment, castings, forgings, weldments, special-purpose machines, jigs, and fixtures.',
    skills: ['Design & Development', 'Modelling & Detailing', 'Wiring Harness', 'CAE Engineering', 'Tool Design', 'Jigs & Fixtures', 'SPM / Industrial Machines'],
    image: 'industry-heavy-engineering.webp',
    detailLink: '/heavy-machinery',
  },
  {
    slug: 'oil-and-gas',
    name: 'Oil & Gas',
    group: 'heavy-energy',
    capabilities: 'Structural engineering, design analysis, stress engineering, piping, test solutions',
    summary: 'Specialized engineering and staffing for upstream/downstream piping design, plant maintenance, stress analysis, and instrumentation.',
    skills: ['Piping E3D Design', 'Process Engineering', 'Plant Maintenance', 'SP3D / FEA', 'Administration', 'Instrumentation'],
    image: 'industry-oil-and-gas.webp',
  },
  {
    slug: 'energy',
    name: 'Energy',
    group: 'heavy-energy',
    capabilities: 'Mechanical & electrical engineering, siting, automation, IoT',
    summary: 'Engineering and workforce support across power generation, renewable wind/solar substations, automation, and grid IoT.',
    skills: ['Mechanical & Electrical Engineering', 'Siting & Plant Ops', 'Industrial Automation', 'IoT Systems'],
    image: 'industry-energy.webp',
  },
  {
    slug: 'defence',
    name: 'Defence',
    group: 'heavy-energy',
    capabilities: 'Electronic warfare systems, system integration, simulators, test solutions, SCM',
    summary: 'High-reliability specialized engineering, system integration, test rigs, and supply chain roles for defence programs.',
    skills: ['Electronic Warfare Systems', 'System Integration', 'Simulators & Test Solutions', 'Supply Chain Management'],
    image: 'industry-defence.webp',
  },
  {
    slug: 'industrial-manufacturing',
    name: 'Industrial & Manufacturing',
    group: 'heavy-energy',
    capabilities: 'Production engineering, manufacturing operations, automation, quality, PLM',
    summary: 'Operational and engineering talent keeping modern production floors efficient, compliant, and digitally connected.',
    skills: ['Production Engineer', 'Manufacturing Engineer', 'Quality Controller', 'PLM'],
    image: 'staffing-shop-floor.webp',
  },
  {
    slug: 'it-networking',
    name: 'IT & Networking',
    group: 'tech-infra',
    capabilities: 'Software development, cloud technologies, data analytics, data science, networking',
    summary: 'Connecting enterprises with skilled full-stack developers, cloud engineers, data specialists, and network architects.',
    skills: ['Full Stack Developer', 'Cloud Technologies', 'Data Analytics', 'Data Science', 'Networking & Testing'],
    image: 'home-cad-workstation.webp',
  },
  {
    slug: 'civil-construction',
    name: 'Civil & Construction',
    group: 'tech-infra',
    capabilities: 'Structural engineering, interior & exterior design, inspection, infrastructure',
    summary: 'Supported through both SAN staffing and SAN Planners & Building Designs across structural and urban infrastructure projects.',
    skills: ['Structural Engineer', 'Interior & Exterior', 'Inspection Engineer', 'Infrastructure'],
    image: 'office-coimbatore.webp',
  },
  {
    slug: 'electrical-embedded',
    name: 'Electrical & Embedded Systems',
    group: 'tech-infra',
    capabilities: 'Harness & routing, design architecture, electrical schematics, embedded firmware',
    summary: 'Cross-sector specialists bridging mechanical CAD packaging with electrical schematics, harnesses, and embedded firmware.',
    skills: ['Harness & Routing', 'Design Architect', 'Electrical Schematic', 'Electrical Drawing'],
    image: 'training-workstations.webp',
  },
]

export const careerFaqs = [
  {
    q: 'What types of job opportunities are available through SAN Engineering Solutions?',
    a: 'We recruit across Mechanical Engineering, Information Technology, Embedded Engineering, SAP, IT Infrastructure, Electrical Engineering, Manufacturing & Industrial functions, and Civil & Construction. Openings depend on active client requirements.',
  },
  {
    q: 'Which industries can I explore career opportunities in?',
    a: 'Aerospace, Agriculture Machinery, Automotive, Locomotives, Mining & Construction, Heavy Engineering, Oil & Gas, Energy, Defence, Industrial & Manufacturing, IT & Networking, Civil & Construction, and Electrical & Embedded Systems.',
  },
  {
    q: 'How can I apply for a job through SAN Engineering Solutions?',
    a: 'Submit your updated resume directly through the form on this page or email info@santechnovation.com with your contact details, qualifications, experience, and specialization.',
  },
  {
    q: 'Can I submit my resume even if no specific opening is listed?',
    a: 'Yes. We hire year-round for upcoming OEM and onsite programs. Submitting your resume puts your profile in front of our recruiters for matching roles as they open.',
  },
  {
    q: 'Can fresh graduates apply for opportunities?',
    a: 'Yes, opportunities for fresh graduates depend on client requirements and eligibility criteria. Freshers can also upskill through our certified training division for CAD, VLSI, embedded, and full-stack readiness.',
  },
  {
    q: 'What information should I include in my resume?',
    a: 'Include educational qualifications, technical skills/tools (e.g. CATIA, Creo, NX, ANSYS, Java, SAP, Embedded C), work experience, certifications, current location, notice period, and contact details.',
  },
  {
    q: 'What is the selection process?',
    a: 'Typically four phases: initial profile screening, TA Lead evaluation, technical SME assessment, and client interview rounds — followed by background verification (BGV) and onboarding.',
  },
  {
    q: 'Can I apply for more than one technical domain?',
    a: 'Yes. Let our recruitment team know your overlapping strengths in your resume or submission; we evaluate fit across every relevant active position.',
  },
  {
    q: 'How will I know if my profile has been shortlisted?',
    a: 'Our recruitment team contacts shortlisted candidates directly by phone or email with interview schedules and next-step details.',
  },
  {
    q: 'How can I contact the recruitment team?',
    a: 'Reach our team anytime at info@santechnovation.com or submit an enquiry through our Contact page.',
  },
] as const
