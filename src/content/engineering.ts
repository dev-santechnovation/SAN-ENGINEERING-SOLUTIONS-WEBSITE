export const engineering = {
  title: 'Engineering, from first concept to production',
  intro:
    'We support new product design, product improvement, reverse engineering, cost cutting and old file conversion using CAD, CAM and CAE.',
  image: { src: 'engineering-excavator.webp', alt: 'Construction machinery graphic' },
  servicesHeading: 'What we do',
  services: [
    {
      title: 'Product design and definition',
      summary: 'We turn your idea into clear 3D models and drawings that can be made.',
      items: ['CAD modelling and detailing', 'Packaging in plastics and sheet metal', 'DFM, DFX and FMEA studies', 'Design automation'],
    },
    {
      title: 'Engineering analysis and certification',
      summary: 'We test designs on the computer to find weak points before you build.',
      items: [
        'Linear and non-linear structural analysis',
        'Thermal and electromechanical coupled analysis',
        'CFD, multi-body dynamics and kinematics',
        'Lightweighting and performance optimization',
      ],
    },
    {
      title: 'Embedded and electronics',
      summary: 'We build the hardware and software that make your product work.',
      items: ['Firmware development', 'Hardware engineering', 'Application software and mobile apps', 'IoT analytics, AI and advanced analytics'],
    },
    {
      title: 'Manufacturing engineering',
      summary: 'We plan tools, machines and factory layout so production runs smoothly.',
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
      summary: 'We design and fit wiring, pipes and systems so everything works together.',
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
      summary: 'We set up and support the software that manages your product data.',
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
