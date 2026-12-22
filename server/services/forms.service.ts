import { dbReady } from '../config/db.ts'
import { Submission } from '../models/Submission.ts'
import { transporter, mailFrom, mailTo, esc, oneLine, labels } from './mail.service.ts'

export interface UploadedFile {
  originalname: string
  mimetype: string
  size: number
  buffer: Buffer
}

/** 1. Keep the submission in MongoDB (the record). Returns its id, or null when it could not be saved. */
export async function storeSubmission(kind: 'contact' | 'training' | 'resume', values: Record<string, unknown>, file: UploadedFile | undefined, ip: string | undefined) {
  if (!dbReady()) return null
  try {
    const { name, email, phone, website: _w, ...rest } = values
    const doc = await Submission.create({
      kind,
      name: String(name),
      email: String(email),
      phone: phone ? String(phone) : undefined,
      fields: Object.fromEntries(Object.entries(rest).filter(([, v]) => v)),
      file: file ? { filename: oneLine(file.originalname) || 'attachment', contentType: file.mimetype, size: file.size, data: file.buffer } : undefined,
      hasFile: Boolean(file),
      ip,
    })
    return doc._id
  } catch (err) {
    console.error('Saving submission failed:', err instanceof Error ? err.message : err)
    return null
  }
}

/** 2. Email the team a notification. Returns true when it was sent. */
export async function notifyTeam(values: Record<string, unknown>, subject: string, file: UploadedFile | undefined, savedId: unknown) {
  if (!transporter) return false
  const rows = Object.entries(values).filter(([k, v]) => k !== 'website' && v)
  const html = `<table cellpadding="6" style="border-collapse:collapse;font-family:Arial,sans-serif">${rows
    .map(([k, v]) => `<tr><th align="left" valign="top">${esc(labels[k] ?? k)}</th><td>${esc(v).replace(/\n/g, '<br>')}</td></tr>`)
    .join('')}</table>`
  const text = rows.map(([k, v]) => `${labels[k] ?? k}: ${v}`).join('\n')
  try {
    await transporter.sendMail({
      from: `"SAN website" <${mailFrom}>`,
      to: mailTo,
      replyTo: `"${oneLine(values.name)}" <${String(values.email)}>`,
      subject: oneLine(subject),
      text,
      html,
      attachments: file ? [{ filename: oneLine(file.originalname) || 'attachment', content: file.buffer }] : [],
    })
    if (savedId) await Submission.updateOne({ _id: savedId }, { mailed: true }).catch(() => {})
    return true
  } catch (err) {
    console.error('sendMail failed:', err instanceof Error ? err.message : err)
    return false
  }
}

/** Send a reply from the support mailbox to the person who submitted. */
export async function sendReply(to: string, subject: string, body: string) {
  if (!transporter) return false
  await transporter.sendMail({
    from: `"SAN Engineering Solutions" <${mailFrom}>`,
    to,
    subject: oneLine(subject),
    text: body,
    html: `<div style="font-family:Arial,sans-serif;white-space:pre-line">${esc(body)}</div>`,
  })
  return true
}
