export interface Program {
  slug: string
  name: string
  description: string
  covers: readonly string[]
}

export const training = {
  title: 'Training that gets engineers ready for the job',
  intro: 'Certified programs that combine industry-specific skills with the soft skills employers look for.',
  cta: 'Ask about a program',
  image: { src: 'training-workstations.webp', alt: 'A computer training lab with rows of workstations' },
  programsHeading: 'Programs',
  programs: [
    {
      slug: 'mechanical-engineering',
      name: 'Mechanical engineering',
      description: 'Current design engineering practice and CAD tools.',
      covers: ['3D modelling and detailing', 'CAE, CFD and MBD', 'Interior and exterior design', 'Piping and routing', 'Stack-up analysis and GD&T', 'Wiring harness'],
    },
    {
      slug: 'vlsi-design-and-verification',
      name: 'VLSI design and verification',
      description: 'In-depth exposure to VLSI design and functional verification.',
      covers: ['Analog and digital circuit design', 'RTL design', 'IP design and SoC integration', 'Verilog, SystemVerilog and VHDL', 'AMBA SoC bus protocols', 'UVM'],
    },
    {
      slug: 'embedded-and-automotive-systems',
      name: 'Embedded and automotive systems',
      description: 'Core concepts and practical work in embedded and automotive systems.',
      covers: ['Electronics applications', 'Advanced C and embedded C', 'PIC and ARM STM microcontrollers', 'UART, SPI, I2C, CAN and UDS'],
    },
    {
      slug: 'full-stack-web-development',
      name: 'Full stack web development',
      description: 'Build complete, robust web applications.',
      covers: ['HTML, CSS, JavaScript', 'React', 'Node.js', 'MongoDB', 'SQL'],
    },
    {
      slug: 'programming-languages',
      name: 'Programming languages',
      description: 'Core concepts, modern methods and practical use for software development.',
      covers: ['C', 'C++', 'Java', 'Python'],
    },
    {
      slug: 'internet-of-things',
      name: 'Internet of Things',
      description: 'Apply IoT to real-world problems.',
      covers: ['MQTT', 'ESP8266, ESP32 and NodeMCU', 'IFTTT, Blynk, Node-RED and AWS'],
    },
  ] as readonly Program[],
  covers: 'What you will cover',
  ask: 'Ask about this program',
  custom: {
    image: { src: 'training-team.webp', alt: 'A trainer presenting to a small group' },
    heading: 'Built around your team',
    text: 'Every organization has its own goals. Tell us your requirement and we will put together a program just for you.',
    cta: 'Plan a custom program',
  },
  enquiry: {
    heading: 'Ask about a program',
    audiences: ['Student', 'Working engineer', 'Company'],
    customOption: 'Custom program for my team',
  },
} as const
