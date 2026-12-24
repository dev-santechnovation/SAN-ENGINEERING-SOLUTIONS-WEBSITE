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
    detail: 'Grew quickly to serve 20+ global companies with permanent, contract and contract-to-hire staffing, plus engineering services.',
  },
  {
    year: '2022',
    name: 'SAN Technovation Pvt Ltd',
    summary: 'Expanded into Embedded Systems, PCB Design, VLSI, Full Stack IT, and Data Science.',
    detail: 'Running practical college courses and moving towards our own products.',
  },
  {
    year: '2024',
    name: 'SAN Planners & Building Designs',
    summary: 'Started civil and city infrastructure engineering services.',
    detail: '100+ projects completed, including plan approvals, 3D building design, structure analysis and Single Window Portal approvals.',
  },
] as const

export const keyMetrics = [
  { value: '2017', label: 'Established in' },
  { value: '50+', label: 'Recruiters PAN India' },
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
  { name: 'Digitization & Automation', phase: 'Development', detail: 'Design automation, IoT data, AI, advanced data study and turning old records digital.' },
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
    note: 'Started our offshore work for CNHi and long-term technical staffing.',
  },
  {
    year: '2022',
    title: 'Expanding Our Client Network',
    clients: ['Tech Mahindra', 'Axiscades Technologies Pvt. Ltd.'],
    note: 'Grew IT, engineering and permanent or third-party hiring for leading technology companies.',
  },
  {
    year: '2023',
    title: 'Strengthening Industry Partnerships',
    clients: ['Cyient Limited', 'Quest Global Engineering Service', 'TATA Technologies', 'Hinduja Groups'],
    note: 'Hired more in aerospace, automotive, embedded and business technology.',
  },
  {
    year: '2024',
    title: 'Extending Deployment Support',
    clients: ['LTTS', 'Bull Machines (OEM)'],
    note: 'Grew direct engineering work for manufacturers, along with construction and heavy machine projects.',
  },
  {
    year: '2025',
    title: 'Continuing Our Growth',
    clients: ['TATA Autocomp System Limited', 'EPCOGEN Private Limited'],
    note: 'New partnerships in vehicle systems and industrial energy engineering.',
  },
] as const

export const staffingModels = [
  {
    id: 'permanent',
    name: 'Permanent Staffing',
    subtitle: 'The right people for long-term growth',
    description:
      'We hire qualified people for permanent jobs in engineering, technology and special business roles, matched to your needs and company culture.',
    bestFor: 'Building core long-term engineering and IT teams',
  },
  {
    id: 'contract',
    name: 'Contract Staffing',
    subtitle: 'Flexible staff for project needs',
    description:
      'Skilled people for short-term or project work, so your team meets deadlines without adding permanent staff.',
    bestFor: 'Short projects, busy periods and fixed time frames',
  },
  {
    id: 'c2h',
    name: 'Contract-to-Hire',
    subtitle: 'Try people before hiring them for good',
    description:
      'Take people on contract first, and make them permanent after you see their work, skills and teamwork.',
    bestFor: 'Important roles where seeing real work lowers risk',
  },
  {
    id: 'odc',
    name: 'Offshore Development Teams',
    subtitle: 'Dedicated technical people for your projects',
    description:
      'Build your own offshore team for software, mechanical design, wiring harness, hydraulics and technical manuals, matched to your project plan.',
    bestFor: 'Long-running R&D, CAD/CAE work and extra engineering teams',
  },
  {
    id: 'rpo',
    name: 'Recruitment Process Outsourcing (RPO)',
    subtitle: 'Organised hiring in large numbers',
    description:
      'Our hiring experts find, screen, coordinate and onboard people based on your priorities.',
    bestFor: 'Regular hiring of many technical people in many areas',
  },
  {
    id: 'htd',
    name: 'Hire – Train – Deploy',
    subtitle: 'Job-ready people from our training programmes',
    description:
      'We hire, train and certify people on the exact tools your project needs, so they can work from day one.',
    bestFor: 'Projects that need job-ready engineers on specific tools and skills',
  },
] as const

export const deliveryCapabilities = [
  { value: '50+', label: 'Recruiters PAN India' },
  { value: '3–10 days', label: 'Turnaround time' },
  { value: '100+', label: 'Skills hired for' },
] as const

export const deliveryNote =
  'Strong in IT services, technology products, banking and finance, retail, healthcare and mechanical fields, with hiring teams across Tamil Nadu that also reach smaller towns.'

export const recruitmentInfrastructure = [
  {
    title: '50+ Recruiters PAN India',
    detail: 'Recruiters working from Perundurai and Coimbatore, including 15+ experts only for automotive, mechanical and oil and gas roles.',
  },
  {
    title: 'In-House Training Division',
    detail: 'We select graduates from NAAC-accredited colleges and train them on your CAD, CAE, embedded and software tools before they join.',
  },
  {
    title: 'Career Connect AI Database',
    detail: 'Our own database of over 3.2 lakh candidate profiles in mechanical, IT, embedded systems, SAP and infrastructure.',
  },
  {
    title: 'In-House ATS & TAG Network',
    detail: 'A system to track each application status live, supported by our referral network and LinkedIn, Naukri, Shine and Indeed.',
  },
] as const

export const recruitmentPhases = [
  {
    phase: 'Phase I',
    title: 'Understanding the Job',
    summary: 'We agree on the job details, qualifications, tools, location and salary before we start searching.',
    items: [
      'Full review of the job description (education, experience, tools, skills, location, budget)',
      'Short team meeting led by the hiring lead to guide the recruiters',
      'Direct contact with your point of contact to clear technical doubts',
    ],
  },
  {
    phase: 'Phase II',
    title: 'Candidate Sourcing',
    summary: 'We search our ready candidates, our own database and job websites.',
    items: [
      'Check our ready candidates and give short tool training where needed',
      'Targeted search across 3.2 lakh+ Career Connect AI candidate profiles',
      'Search at the same time on Naukri, LinkedIn, Indeed, Shine.com and referrals',
    ],
  },
  {
    phase: 'Phase III',
    title: 'Checking the Candidates',
    summary: 'Three rounds of checks by HR, the hiring lead and a technical expert.',
    items: [
      'First phone check by our recruiters',
      'Hiring lead check: education, experience, gaps, moving, salary and notice period',
      'Technical check and skill test by a subject expert',
    ],
  },
  {
    phase: 'Phase IV',
    title: 'Client Interview and Joining',
    summary: 'We arrange interviews, share updates, verify details and help with joining.',
    items: [
      'Selected profiles are sent to your contact person for final interviews',
      'Regular interview updates and keeping candidates interested',
      'Background check and smooth joining',
    ],
  },
] as const

export const slaAndTerms = {
  tat: [
    { level: 'Basic', time: 'Within 2 Hours', note: 'Standard engineering, drafting, and IT support roles' },
    { level: 'Advanced', time: 'Within 1 Business Day', note: 'Mid-level domain specialists across CAD, CAE, IT & SAP' },
    { level: 'Pro Advanced', time: 'Within 2 Business Days', note: 'Rare skills, system designers, team leads and embedded roles' },
  ],
  replacement: [
    'Free replacement within 10 days if a person we placed leaves within 90 days of joining for personal reasons, poor work, bad conduct or wrong skills.',
    'No service charge for a replacement within the 90-day guarantee.',
    'Does not apply if the person leaves because the project was closed, reduced or cut.',
  ],
  payment: [
    'The service charge is due when the candidate joins within 30 days (not more than 45 days) of the offer.',
    'Pay the invoice within 30 days of receiving it, after TDS as per tax law.',
    'GST debit or credit notes are given for any changes.',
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
    intro: 'System and infrastructure experts who keep your business systems running well.',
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
    'A dedicated offshore centre supporting farm and construction equipment brands such as Case IH and New Holland in North America and in Europe and India.',
  totalResources: 90,
  regions: [
    { region: 'North America (NAFTA)', sites: ['New Holland', 'Fargo', 'Burge', 'Burlington', 'Liche'] },
    { region: 'Europe & India (EMEA)', sites: ['Zedelgem', 'New Delhi', 'Coex', 'Mount Joy'] },
  ],
  teams: [
    { name: 'IP Scrub (Fluid Conveyance)', count: 30, scope: 'Collecting data on hydraulic tubes, hoses and end fittings to create new models.' },
    { name: 'BESS Team', count: 20, scope: 'Large 3D models and drawings for farm, harvesting and heavy machines, including castings, sheet metal and hydraulics.' },
    { name: 'K-Line Team', count: 10, scope: 'Tool design, manufacturing fixtures and part transport checks.' },
    { name: 'Tech Publication Team', count: 10, scope: 'Publishing part manuals using automation.' },
    { name: 'Labelling Team', count: 10, scope: 'Labelling images so smart harvesting machines can separate grain from waste.' },
    { name: 'Electrical Wiring Harness', count: 5, scope: 'Electrical assemblies, harness routing, networking, flattening, and detailing for cabins & harvesters.' },
    { name: 'DFA Lite Team', count: 5, scope: 'Model changes, engineering updates and fixes for customers.' },
  ],
  npdNote: 'New product and research work covers the Maxi Cabin, Tele Handler, Smart Skid and the look of bumpers, canopies and bonnets, from idea to final design.',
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
    summary: 'Engineering and hiring support for vehicle bodies, interiors and exteriors, electric vehicle systems, wiring and vehicle software.',
    skills: ['Mechanical Engineering', 'Design & Development', 'Modelling & Detailing', 'Wiring Harness', 'CAE Engineering', 'ADAS / AUTOSAR / HMI'],
    image: 'industry-automotive.webp',
  },
  {
    slug: 'aerospace',
    name: 'Aerospace',
    group: 'mobility',
    capabilities: 'Concept design, structures & interior engineering, avionics, manufacturing support',
    summary: 'Engineering and hiring support for aircraft frames, engines, cabin interiors, strength analysis and aircraft electronics.',
    skills: ['Design & Development', 'Modelling & Detailing', 'Wiring Harness', 'CAE Engineering', 'Structural / Stress Analysis', 'Cabin Design'],
    image: 'industry-aerospace.webp',
  },
  {
    slug: 'agriculture-machinery',
    name: 'Agriculture Machinery',
    group: 'mobility',
    capabilities: 'Design, analysis, system integration, hydraulics, pneumatics, attachments',
    summary: 'Supporting tractors, combine harvesters, hydraulic attachments, cabins, and smart agri-equipment through CAD/CAE and dedicated teams.',
    skills: ['Engineering & Technical Design', 'Hydraulics & Pneumatics', 'Cabin & Sheetmetal Assemblies', 'Manufacturing Support'],
    image: 'industry-agriculture-machinery.webp',
  },
  {
    slug: 'locomotives',
    name: 'Locomotives',
    group: 'mobility',
    capabilities: 'Tool design, concept design, analysis, jigs & fixtures, structures & interiors',
    summary: 'Railway engineering and hiring support for train structures, interiors, tools and projects.',
    skills: ['Concept & Tool Design', 'Jigs & Fixtures', 'Structural Analysis', 'Interior Engineering'],
    image: 'industry-locomotives.webp',
  },
  {
    slug: 'mining-and-construction',
    name: 'Mining & Construction',
    group: 'heavy-energy',
    capabilities: 'Design, analysis, NPD, CPD, vehicle engineering, telematics, fleet management',
    summary: 'Engineering and staffing for earth-moving, digging and self-driving haul machines.',
    skills: ['Subsystem Design', 'Hydraulic Routing', 'Harness Routing', 'CAE & Reverse Engineering'],
    image: 'industry-mining-and-construction.webp',
    detailLink: '/heavy-machinery',
  },
  {
    slug: 'heavy-engineering',
    name: 'Heavy Engineering',
    group: 'heavy-energy',
    capabilities: 'Design, analysis, NPD, CPD, tool design, SPM & industrial machines',
    summary: 'Large industrial machines, cast, forged and welded parts, special machines, jigs and fixtures.',
    skills: ['Design & Development', 'Modelling & Detailing', 'Wiring Harness', 'CAE Engineering', 'Tool Design', 'Jigs & Fixtures', 'SPM / Industrial Machines'],
    image: 'industry-heavy-engineering.webp',
    detailLink: '/heavy-machinery',
  },
  {
    slug: 'oil-and-gas',
    name: 'Oil & Gas',
    group: 'heavy-energy',
    capabilities: 'Structural engineering, design analysis, stress engineering, piping, test solutions',
    summary: 'Engineering and staffing for oil and gas piping design, plant upkeep, strength analysis and instruments.',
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
    summary: 'Reliable engineering, system setup, test equipment and supply chain roles for defence projects.',
    skills: ['Electronic Warfare Systems', 'System Integration', 'Simulators & Test Solutions', 'Supply Chain Management'],
    image: 'industry-defence.webp',
  },
  {
    slug: 'industrial-manufacturing',
    name: 'Industrial & Manufacturing',
    group: 'heavy-energy',
    capabilities: 'Production engineering, manufacturing operations, automation, quality, PLM',
    summary: 'People who keep modern factories efficient, safe and digitally connected.',
    skills: ['Production Engineer', 'Manufacturing Engineer', 'Quality Controller', 'PLM'],
    image: 'industry-manufacturing.webp',
  },
  {
    slug: 'it-networking',
    name: 'IT & Networking',
    group: 'tech-infra',
    capabilities: 'Software development, cloud technologies, data analytics, data science, networking',
    summary: 'We connect companies with skilled full-stack developers, cloud engineers, data experts and network designers.',
    skills: ['Full Stack Developer', 'Cloud Technologies', 'Data Analytics', 'Data Science', 'Networking & Testing'],
    image: 'industry-it-networking.webp',
  },
  {
    slug: 'civil-construction',
    name: 'Civil & Construction',
    group: 'tech-infra',
    capabilities: 'Structural engineering, interior & exterior design, inspection, infrastructure',
    summary: 'Handled by SAN staffing and SAN Planners & Building Designs for building and city infrastructure projects.',
    skills: ['Structural Engineer', 'Interior & Exterior', 'Inspection Engineer', 'Infrastructure'],
    image: 'industry-civil-construction.webp',
  },
  {
    slug: 'electrical-embedded',
    name: 'Electrical & Embedded Systems',
    group: 'tech-infra',
    capabilities: 'Harness & routing, design architecture, electrical schematics, embedded firmware',
    summary: 'Experts who work across mechanical CAD, electrical drawings, wiring and embedded software.',
    skills: ['Harness & Routing', 'Design Architect', 'Electrical Schematic', 'Electrical Drawing'],
    image: 'industry-electrical-embedded.webp',
  },
]

export const careerFaqs = [
  {
    q: 'What kinds of jobs can I find through SAN Engineering Solutions?',
    a: 'We recruit across Mechanical Engineering, Information Technology, Embedded Engineering, SAP, IT Infrastructure, Electrical Engineering, Manufacturing & Industrial functions, and Civil & Construction. Openings depend on active client requirements.',
  },
  {
    q: 'Which industries can I explore career opportunities in?',
    a: 'Aerospace, Agriculture Machinery, Automotive, Locomotives, Mining & Construction, Heavy Engineering, Oil & Gas, Energy, Defence, Industrial & Manufacturing, IT & Networking, Civil & Construction, and Electrical & Embedded Systems.',
  },
  {
    q: 'How can I apply for a job through SAN Engineering Solutions?',
    a: 'Submit your updated resume directly through the form on this page or email info@sanengineeringsolutions.com with your contact details, qualifications, experience, and specialization.',
  },
  {
    q: 'Can I submit my resume even if no specific opening is listed?',
    a: 'Yes. We hire all year for upcoming client projects. Send your resume and our recruiters will match you when roles open.',
  },
  {
    q: 'Can fresh graduates apply for opportunities?',
    a: 'Yes, it depends on client needs and eligibility. Freshers can also learn CAD, VLSI, embedded and full-stack skills through our certified training.',
  },
  {
    q: 'What information should I include in my resume?',
    a: 'Include educational qualifications, technical skills/tools (e.g. CATIA, Creo, NX, ANSYS, Java, SAP, Embedded C), work experience, certifications, current location, notice period, and contact details.',
  },
  {
    q: 'What is the selection process?',
    a: 'Usually four steps: profile check, hiring lead review, technical test and client interviews, followed by a background check and joining.',
  },
  {
    q: 'Can I apply for more than one technical domain?',
    a: 'Yes. Mention your other skills in your resume. We check you against every suitable open role.',
  },
  {
    q: 'How will I know if my profile has been shortlisted?',
    a: 'Our hiring team calls or emails selected candidates with interview times and next steps.',
  },
  {
    q: 'How can I contact the recruitment team?',
    a: 'Reach our team anytime at info@sanengineeringsolutions.com or submit an enquiry through our Contact page.',
  },
] as const
