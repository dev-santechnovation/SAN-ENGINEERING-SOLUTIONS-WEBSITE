export const home = {
  hero: {
    title: 'Building a brighter future through engineering excellence',
    text: 'Product engineering, technical staffing and certified training for the companies that build vehicles, aircraft and heavy machinery.',
    cta: 'Discuss a project',
    secondary: { label: 'See our services', to: '#services' },
    image: { src: 'hero-drawing-to-machine.webp', alt: 'A CNC machining centre, shown as a blue line drawing on the left and as the real machine on the right' },
  },
  clients: {
    heading: 'Teams we work with',
    // Plain text until SAN supplies approved logo files.
    names: [
      'HCL', 'Cyient', 'Tata Technologies', 'Tech Mahindra', 'Mahindra',
      'Caresoft', 'Bull', 'Tata Motors', 'Satven', 'Motherson',
      'Hinduja Tech', 'AXISCADES', 'TAFE', 'Onward Technologies', 'Quest Global',
    ],
  },
  services: {
    heading: 'One partner for the work, the people and the skills',
    engineering: {
      title: 'Engineering services',
      text: 'Everything from new product development to engineering design support and legacy migration.',
      link: 'Explore engineering',
      to: '/engineering-services',
      image: { src: 'home-cad-workstation.webp', alt: 'An engineer working at a CAD workstation' },
    },
    staffing: {
      title: 'Technical staffing',
      text: 'Contract, permanent and contract-to-hire engineers who fit your team and your ambitions.',
      link: 'Explore staffing',
      to: '/staffing-solutions',
    },
    training: {
      title: 'Training',
      text: 'Certified programs for engineering roles, backed by soft skills training.',
      link: 'Explore training',
      to: '/training-services',
    },
  },
  industries: { heading: 'Industries we serve' },
  growth: { heading: 'From 18 people to 257 in six years' },
  closing: {
    heading: 'Tell us what you are building',
    text: 'Share your project, hiring or training need and our team will get back to you.',
    cta: 'Discuss a project',
  },
} as const
