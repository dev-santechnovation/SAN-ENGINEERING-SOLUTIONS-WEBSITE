import nodemailer from 'nodemailer'
import { env } from '../config/env.ts'

const { smtp } = env

export const mailTo = smtp.mailTo
export const mailFrom = smtp.user

/** null when SMTP is not configured: the site then keeps submissions in the database only. */
export const transporter =
  smtp.host && smtp.user && smtp.pass && smtp.mailTo
    ? nodemailer.createTransport({
        host: smtp.host,
        port: smtp.port,
        secure: smtp.port === 465,
        auth: { user: smtp.user, pass: smtp.pass },
      })
    : null

export const esc = (s: unknown) =>
  String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')

// Header values must never carry line breaks.
// oxlint-disable-next-line no-control-regex
export const oneLine = (s: unknown) => String(s ?? '').replace(/[\r\n\u0000-\u001f"<>]/g, ' ').trim().slice(0, 120)

export const labels: Record<string, string> = {
  need: 'Needs help with',
  name: 'Name',
  company: 'Company',
  email: 'Email',
  phone: 'Phone',
  industry: 'Industry',
  serviceRequired: 'Service required',
  positions: 'Number of positions',
  jobLocation: 'Job location',
  message: 'Message',
  source: 'Enquiry type',
  program: 'Program',
  audience: 'I am a',
  field: 'Field',
  experience: 'Work experience',
  job: 'Applying for',
  jobId: 'Job ID',
}
