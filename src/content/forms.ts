export const failureText =
  'Your message was not sent. Try again, or email info@santechnovation.com.'

export const needs = [
  { value: 'engineering', label: 'Engineering' },
  { value: 'staffing', label: 'Staffing' },
  { value: 'training', label: 'Training' },
] as const

export const careerFields = [
  'Automotive',
  'Heavy engineering',
  'Industrial and manufacturing',
  'Aerospace',
  'Oil and gas',
  'Electrical and embedded',
  'Civil and construction',
  'IT and networking',
] as const

export const contactPage = {
  title: 'Talk to our team',
  text: 'Engineering, staffing or training: tell us what you need.',
  success: 'Message sent. We will reply by email.',
  emailError: 'Enter an email address like name@company.com',
  directions: 'Get directions',
  mapHeading: 'Find us',
}

export const experienceTiers = [
  'Fresher',
  '0-1 Year',
  '1-2 Years',
  '2-5 Years',
  'Above 5 years',
] as const

export const careersPage = {
  title: 'Work on machines that matter',
  breadcrumb: 'Careers',
  text: 'We place and employ engineers across automotive, aerospace, embedded, heavy engineering, manufacturing and IT.',
  image: { src: 'careers-team.webp', alt: 'Engineers holding a team meeting around a conference table' },
  openingsHeading: 'Current openings',
  empty: 'No specific openings are listed right now, but we hire year-round across all 8 engineering domains. Submit your resume below and our recruitment team will contact you as soon as a role fits.',
  formHeading: 'Send your resume',
  success: 'Resume received. We will contact you when a role fits.',
}

export const clientHiring = {
  heading: 'Tell us who you need to hire',
  text: 'Share the roles, headcount and location. A recruitment lead from SAN replies by email, usually within one working day.',
  success: 'Hiring request received. Our recruitment team will contact you shortly.',
}

export const trainingForm = { success: 'Enquiry sent. We will reply by email.' }
