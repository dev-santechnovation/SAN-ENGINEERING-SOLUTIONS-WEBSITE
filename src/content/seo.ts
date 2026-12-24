export type PageKey =
  | 'home' | 'engineering' | 'productDevelopment' | 'designSupport' | 'dataConversion'
  | 'staffing' | 'training' | 'industries' | 'heavyMachinery' | 'odc' | 'about' | 'contact' | 'careers' | 'projects' | 'products' | 'blogs'

export const seo: Record<PageKey, { title: string; description: string; path: string }> = {
  home: {
    path: '/',
    title: 'SAN Engineering Solutions: engineering, staffing and training',
    description: 'Product engineering, technical staffing and engineering training from Coimbatore and Erode, Tamil Nadu.',
  },
  engineering: {
    path: '/engineering-services',
    title: 'Engineering services: CAD, CAE, embedded, PLM / SAN',
    description: 'Product design, strength and flow analysis, embedded, manufacturing and PLM services from idea to production.',
  },
  productDevelopment: {
    path: '/product-development',
    title: 'Product Development: Concept, CAD, CAE, GD&T / SAN',
    description: 'Concept development, reverse engineering, detail engineering, CAD, CAE, VAVE, drawings and dimensional management.',
  },
  designSupport: {
    path: '/design-support',
    title: 'Design & Support: CAD, Sheetmetal, Harness, Checking / SAN',
    description: 'Castings, forgings, mechanical structures, electrical schematics, sheetmetal, harnesses, tooling, hydraulics, plastics and design checking.',
  },
  dataConversion: {
    path: '/data-conversion',
    title: 'Data Conversion: 2D to 3D CAD, Legacy Migration / SAN',
    description: 'Turn old 2D drawings into 3D models, move CAD files between software and clean up engineering data.',
  },
  staffing: {
    path: '/staffing-solutions',
    title: 'Engineering staffing: contract and permanent / SAN',
    description: 'Hire engineers on contract, permanent or contract-to-hire terms across automotive, aerospace, manufacturing and IT.',
  },
  training: {
    path: '/training-services',
    title: 'Engineering training: CAD, VLSI, embedded, IoT / SAN',
    description: 'Training in mechanical design, VLSI, embedded systems, full stack development, programming and IoT.',
  },
  industries: {
    path: '/industries',
    title: 'Industries we serve / SAN Engineering Solutions',
    description: 'Engineering support for automotive, aerospace, agriculture, mining, rail, oil and gas, energy and defence.',
  },
  odc: {
    path: '/odc',
    title: 'Offshore Development Centre (ODC) / SAN Engineering Solutions',
    description: 'Dedicated offshore engineering teams for software, mechanical design, wiring harness, hydraulics and technical publication.',
  },
  heavyMachinery: {
    path: '/heavy-machinery',
    title: 'Heavy Machinery Engineering: Mining & Construction / SAN',
    description: 'Concept design, subsystem design, CAE, hydraulic & harness routing, reverse engineering and value engineering for heavy machinery.',
  },
  about: {
    path: '/about-us',
    title: 'About SAN Engineering Solutions',
    description: 'An integrated engineering, technology, training and staffing company with offices in Coimbatore and Erode.',
  },
  contact: {
    path: '/contact-us',
    title: 'Contact SAN Engineering Solutions',
    description: 'Discuss an engineering project, staffing need or training program with our Coimbatore and Erode offices.',
  },
  products: {
    path: '/products',
    title: 'Products / SAN Engineering Solutions',
    description: 'SAN HRMS, CareerConnect AI, CareerConnect ATS and SAN LMS.',
  },
  projects: {
    path: '/projects',
    title: 'Projects / SAN Engineering Solutions',
    description: 'Engineering projects delivered by SAN Engineering Solutions.',
  },
  blogs: {
    path: '/blogs',
    title: 'Blogs / SAN Engineering Solutions',
    description: 'Engineering, hiring and training articles from SAN Engineering Solutions.',
  },
  careers: {
    path: '/careers',
    title: 'Careers at SAN Engineering Solutions',
    description: 'Send your resume for engineering roles in automotive, aerospace, embedded, manufacturing and IT.',
  },
}
