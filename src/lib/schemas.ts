import { z } from 'zod'

const text = (max: number) => z.string().trim().max(max)
const required = (label: string, max = 200) => text(max).min(1, `Enter ${label}`)
const email = text(200).regex(/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/, 'Enter an email address like name@company.com')
const phone = text(30).regex(/^[0-9+()\-\s]{7,20}$/, 'Enter a phone number')

export const contactSchema = z.object({
  need: z.enum(['engineering', 'staffing', 'training'], { error: 'Choose what you need help with' }),
  name: required('your name'),
  company: text(200).optional(),
  email,
  phone: z.union([z.literal(''), phone]).optional(),
  industry: text(120).optional(),
  serviceRequired: text(120).optional(),
  positions: text(40).optional(),
  jobLocation: text(120).optional(),
  message: required('a message', 5000),
  source: text(40).optional(), // e.g. client-hiring
  website: z.string().optional(), // honeypot
})

export const trainingSchema = z.object({
  name: required('your name'),
  email,
  phone,
  program: required('a program'),
  audience: text(50).optional(),
  website: z.string().optional(),
})

export const resumeSchema = z.object({
  name: required('your name'),
  email,
  phone,
  field: required('a field'),
  experience: text(30).optional(),
  job: text(200).optional(), // opening applied for
  jobId: text(60).optional(),
  website: z.string().optional(),
})

export type ContactInput = z.infer<typeof contactSchema>

export const fileRules = {
  contact: { exts: ['pdf', 'docx', 'png', 'jpg', 'jpeg', 'step', 'stp', 'dwg'], maxBytes: 10 * 1024 * 1024, label: 'PDF, DOCX, PNG, JPG, STEP or DWG up to 10 MB' },
  resume: { exts: ['pdf', 'docx'], maxBytes: 5 * 1024 * 1024, label: 'PDF or DOCX up to 5 MB' },
} as const

export function checkFile(
  name: string,
  size: number,
  rule: { exts: readonly string[]; maxBytes: number; label: string },
): string | null {
  const ext = name.split('.').pop()?.toLowerCase() ?? ''
  if (!rule.exts.includes(ext)) return `Attach a file: ${rule.label}`
  if (size > rule.maxBytes) return `File is too large. ${rule.label}`
  return null
}
