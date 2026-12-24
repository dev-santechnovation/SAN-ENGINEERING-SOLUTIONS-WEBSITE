import { z } from 'zod'
import { statuses } from '../models/Submission.ts'

const str = (n: number) => z.string().trim().max(n)

export const loginBody = z.object({ username: z.string().max(200), password: z.string().max(200) })

export const openingBody = z.object({
  title: str(160).min(1),
  field: str(80).min(1),
  client: str(120).optional(),
  location: str(120).optional(),
  experience: str(60).optional(),
  employmentType: str(60).optional(),
  description: str(5000).optional(),
  closesAt: z.union([z.string().trim().regex(/^\d{4}-\d{2}-\d{2}$/), z.literal(''), z.null()]).optional(),
  active: z.boolean().optional(),
})
export const openingPatch = openingBody.partial()
export const integrationJobBody = openingBody.extend({ externalId: z.string().regex(/^[A-Za-z0-9_-]{1,80}$/) })

export const submissionPatch = z
  .object({ status: z.enum(statuses).optional(), notes: str(2000).optional(), owner: str(80).optional() })
  .refine((v) => Object.keys(v).length > 0, 'Nothing to update')

export const replyBody = z.object({ subject: str(150).min(1, 'Add a subject'), body: str(5000).min(1, 'Add a message') })

export const passwordBody = z.object({ current: z.string().min(1).max(200), next: z.string().min(8, 'The new password needs at least 8 characters').max(200) })

export const postBody = z.object({
  title: str(160).min(1, 'Add a title'),
  slug: str(80).optional(),
  excerpt: str(300).optional(),
  body: str(40000).optional(),
  cover: z.union([z.literal(''), str(300).regex(/^(\/|https:\/\/)/, 'Cover must be an uploaded picture')]).optional(),
  category: str(40).optional(),
  author: str(80).optional(),
  status: z.enum(['draft', 'published']).optional(),
  featured: z.boolean().optional(),
  showOnHome: z.boolean().optional(),
})
export const postPatch = postBody.partial()
export const postOrder = z.object({ ids: z.array(z.string().max(40)).max(500) })

export const projectBody = z.object({
  name: str(160).min(1, 'Add a project name'),
  industry: str(60).optional(),
  summary: str(400).optional(),
  done: z.array(str(300)).max(30).optional(),
  tools: z.array(str(60)).max(30).optional(),
  result: str(400).optional(),
  image: z.union([z.literal(''), str(300).regex(/^(\/|https:\/\/)/, 'Picture must be an uploaded picture')]).optional(),
  link: z.union([z.literal(''), str(300).regex(/^https?:\/\//, 'Link must start with https://')]).optional(),
  status: z.enum(['draft', 'published']).optional(),
})
export const projectPatch = projectBody.partial()

// Editable site content: one schema per key, so only known, well-formed content can be stored.
export const contentSchemas = {
  // Off until switched on in /admin: the Blogs menu, pages and Home section only exist while this is true
  blog: z.object({ enabled: z.boolean() }),
  contact: z.object({
    email: z.string().trim().email().max(120),
    phones: z.array(str(30).min(3)).max(6),
    hours: str(120),
    gstin: str(30).optional(),
    offices: z.array(z.object({ city: str(60).min(1), street: str(200).min(1), locality: str(80), postalCode: str(12) })).max(6),
  }),
  testimonials: z.array(z.object({ quote: str(700).min(1), by: str(120).min(1), visible: z.boolean() })).max(30),
  leadership: z.object({ name: str(80).min(1), title: str(120), bio: str(5000), photo: str(300).regex(/^(\/|https:\/\/)/) }),
} as const
export type ContentKey = keyof typeof contentSchemas
