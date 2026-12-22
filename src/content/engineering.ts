export const engineering = {
  title: 'Engineering, from first concept to production',
  intro:
    'We support new product development, product improvement, reverse engineering, cost reduction and legacy conversion using CAD, CAM and CAE.',
  image: { src: 'engineering-excavator.webp', alt: 'An excavator, shown as a CAD-style line drawing on the left and as the finished machine on the right' },
  servicesHeading: 'What we do',
  services: [
    {
      title: 'Product design and definition',
      items: ['CAD modelling and detailing', 'Packaging in plastics and sheet metal', 'DFM, DFX and FMEA studies', 'Design automation'],
    },
    {
      title: 'Engineering analysis and certification',
      items: [
        'Linear and non-linear structural analysis',
        'Thermal and electromechanical coupled analysis',
        'CFD, multi-body dynamics and kinematics',
        'Lightweighting and performance optimization',
      ],
    },
    {
      title: 'Embedded and electronics',
      items: ['Firmware development', 'Hardware engineering', 'Application software and mobile apps', 'IoT analytics, AI and advanced analytics'],
    },
    {
      title: 'Manufacturing engineering',
      items: [
        'Virtual manufacturing and facility layout',
        'Prototyping and manufacturing support',
        'Tool and mold design',
        'NC and CNC programming',
        'Supply chain management',
      ],
    },
    {
      title: 'System installation',
      items: [
        'Harness layout design and installation',
        'System integration and validation',
        'Mechanical and electrical routing',
        'Plumbing and tubing',
        'Design automation',
      ],
    },
    {
      title: 'PLM services',
      items: [
        'Implementation, integration and operations',
        'Enhancement and maintenance',
        'Engineering application development',
        'Legacy conversion',
      ],
    },
  ],
  process: {
    heading: 'How a product moves through our team',
    steps: [
      'Feasibility analysis',
      'Concept development',
      'Detailed design',
      'Design optimization',
      'Virtual prototyping',
      'Data conversion',
      'Technical publication',
    ],
  },
  closing: { heading: 'Have a design problem to solve?', cta: 'Discuss a project' },
} as const
