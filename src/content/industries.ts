export interface Industry {
  slug: string
  name: string
  capabilities: string
}

export const industries: Industry[] = [
  { slug: 'automotive', name: 'Automotive', capabilities: 'Design, analysis, NPD, telematics, ADAS, AUTOSAR, HMI' },
  { slug: 'aerospace', name: 'Aerospace', capabilities: 'Concept design, structures and interior engineering, avionics, manufacturing support' },
  { slug: 'agriculture-machinery', name: 'Agriculture machinery', capabilities: 'Design, analysis, system integration, hydraulics, pneumatics, attachments' },
  { slug: 'mining-and-construction', name: 'Mining and construction', capabilities: 'Design, analysis, NPD, CPD, vehicle engineering, telematics, fleet management' },
  { slug: 'locomotives', name: 'Locomotives', capabilities: 'Tool design, concept design, analysis, jigs and fixtures, structures and interior engineering' },
  { slug: 'heavy-engineering', name: 'Heavy engineering', capabilities: 'Design, analysis, NPD, CPD, vehicle engineering, telematics, fleet management' },
  { slug: 'oil-and-gas', name: 'Oil and gas', capabilities: 'Structural engineering, design analysis, stress engineering, test solutions' },
  { slug: 'energy', name: 'Energy', capabilities: 'Mechanical and electrical engineering, siting, automation, IoT' },
  { slug: 'defence', name: 'Defence', capabilities: 'Electronic warfare systems, system integration, simulators, test solutions, SCM' },
]
