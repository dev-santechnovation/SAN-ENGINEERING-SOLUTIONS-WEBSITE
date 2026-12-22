export const staffing = {
  title: 'Engineers who fit your project and your team',
  intro: 'We connect your business with technical talent that aligns with your ethos and shares your ambitions.',
  cta: 'Request engineers',
  image: { src: 'staffing-shop-floor.webp', alt: 'A machinist operating a milling machine on a shop floor' },
  hire: {
    heading: 'Choose how you hire',
    models: [
      {
        name: 'Contract staffing',
        bestFor: 'Ramping up quickly for short-term projects.',
        how: 'Skilled professionals who can hit the ground running and keep your project on track.',
      },
      {
        name: 'Permanent staffing',
        bestFor: 'Adding long-term members to your team.',
        how: 'We learn your business and culture, then find candidates who are qualified and a good fit.',
      },
      {
        name: 'Contract-to-hire',
        bestFor: 'Evaluating before you commit.',
        how: 'A contract position with the potential for full-time employment once you have seen performance and fit.',
      },
    ],
  },
  onsite: {
    // Date of this figure is unconfirmed. Confirm with SAN.
    value: 185,
    text: 'engineers working onsite with clients across India',
  },
  roles: {
    heading: 'Roles we fill',
    fields: [
      { name: 'Automotive', roles: 'mechanical engineering, design and development, quality engineers and analysts, modelling and detailing, HVAC' },
      { name: 'Heavy engineering', roles: 'tool design, jigs and fixtures, industrial machines, design and development' },
      { name: 'Industrial and manufacturing', roles: 'production engineer, manufacturing engineer, quality controller, PLM' },
      { name: 'Aerospace', roles: 'engine design, structural analysis, stress engineering, cabin design' },
      { name: 'Oil and gas', roles: 'piping design, plant maintenance, SP3D administration, instrumentation' },
      { name: 'Electrical and embedded', roles: 'harness and routing, design architect, electrical schematics, electrical drawing' },
      { name: 'Civil and construction', roles: 'structural engineer, interior and exterior, inspection engineer, infrastructure' },
      { name: 'IT and networking', roles: 'full stack developer, manual and automation testing, cloud technologies, networking engineer' },
    ],
  },
  closing: {
    hiring: { heading: 'Hiring engineers?', cta: 'Request engineers' },
    seeking: { heading: 'Looking for a role?', link: 'Send us your resume' },
  },
} as const
