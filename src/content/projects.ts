/**
 * Products shown on /products and the Home page. To add one: copy a block, fill it in,
 * and put its photo in public/images. Projects are added in /admin instead.
 */
export interface Work {
  id: string
  name: string
  type: 'Project' | 'Product'
  industry: string
  summary: string
  /** The longer story, shown when the card is opened. */
  done: readonly string[]
  tools: readonly string[]
  result?: string
  image: string
  /** The product or project’s own page. */
  link?: string
}

export const works: readonly Work[] = [
  // products: details as published on santechnovation.com
  {
    id: 'hrms',
    name: 'SAN HRMS',
    type: 'Product',
    industry: 'Human Resources',
    summary: 'Manage employees from joining to leaving: records, HR work and your team in one system.',
    done: [
      'Employee onboarding with profiles and documents',
      'Attendance and working-hours tracking',
      'Payroll processing and payslips',
      'Employee and department records',
      'NOC and document approvals',
      'Increment and pay revision workflows',
      'TDS records and compliance',
    ],
    tools: [],
    image: 'product-hrms.webp',
    link: 'https://www.santechnovation.com/product/hrms',
  },
  {
    id: 'ccai',
    name: 'CareerConnect AI',
    type: 'Product',
    industry: 'Recruitment',
    summary: 'An online job portal that connects job seekers and employers through profiles, job posts and easy applications.',
    done: [
      'Job listings across industries',
      'Candidate profiles with skills, certifications and projects',
      'Application submission and status tracking',
      'Employer and talent connectivity',
      'Searchable candidate database for employers',
      'IT, Embedded, Mechanical, Electrical and emerging technology roles',
    ],
    tools: [],
    image: 'product-ccai.webp',
    link: 'https://www.santechnovation.com/product/ccai',
  },
  {
    id: 'ccai-ats',
    name: 'CareerConnect ATS',
    type: 'Product',
    industry: 'Recruitment',
    summary: 'Tracks job applications for hiring teams: candidates and hiring stages in one simple system.',
    done: [
      'Recruitment dashboard',
      'Candidate records and hiring history',
      'Job requisitions',
      'Interview scheduling and feedback',
      'Hiring pipeline and application tracking',
      'Team collaboration',
      'Recruitment metrics and summaries',
    ],
    tools: [],
    image: 'product-ccai-ats.webp',
    link: 'https://www.santechnovation.com/product/ccai-ats',
  },
  {
    id: 'lms',
    name: 'SAN LMS',
    type: 'Product',
    industry: 'Learning',
    summary: 'An online learning system for recorded classes, course material and student access.',
    done: [
      'Recorded sessions and learning videos',
      'Course materials and resources',
      'Secure student login and controlled access',
      'Video uploads by trainers and admins',
      'Admin approval before videos go live',
      'Session availability control',
    ],
    tools: [],
    image: 'product-lms.webp',
    link: 'https://www.santechnovation.com/product/lms',
  },
]
