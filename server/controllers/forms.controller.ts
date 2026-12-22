import type { Request, Response } from 'express'
import type { ZodType } from 'zod'
import { checkFile, type fileRules } from '../../src/lib/schemas.ts'
import { dbReady } from '../config/db.ts'
import { transporter } from '../services/mail.service.ts'
import { storeSubmission, notifyTeam } from '../services/forms.service.ts'

type Rule = (typeof fileRules)[keyof typeof fileRules]

export interface FormOptions {
  kind: 'contact' | 'training' | 'resume'
  schema: ZodType<Record<string, unknown>>
  subject: (v: Record<string, unknown>) => string
  fileField?: string
  rule?: Rule
  fileRequired?: boolean
}

/** Controller factory for the public forms: validate, keep in the database, email the team. */
export const submitForm = (o: FormOptions) => async (req: Request, res: Response) => {
  const parsed = o.schema.safeParse(req.body ?? {})
  const errors: Record<string, string> = {}
  if (!parsed.success) {
    for (const issue of parsed.error.issues) {
      const k = String(issue.path[0] ?? '')
      if (k && !errors[k]) errors[k] = issue.message
    }
  }
  const file = req.file
  if (o.fileField && o.rule) {
    if (file) {
      const msg = checkFile(file.originalname, file.size, o.rule)
      if (msg) errors[o.fileField] = msg
    } else if (o.fileRequired) {
      errors[o.fileField] = `Attach your file: ${o.rule.label}`
    }
  }
  if (Object.keys(errors).length || !parsed.success) {
    res.status(400).json({ ok: false, errors })
    return
  }

  const values = parsed.data
  // Honeypot: bots fill the hidden field. Pretend success, store and send nothing.
  if (values.website) {
    res.json({ ok: true })
    return
  }
  if (!dbReady() && !transporter) {
    console.error('Neither MongoDB nor mail is configured: submission cannot be kept')
    res.status(503).json({ ok: false })
    return
  }

  const savedId = await storeSubmission(o.kind, values, file, req.ip)
  const mailed = await notifyTeam(values, o.subject(values), file, savedId)

  // Success only once at least one of the two actually kept the message.
  if (savedId || mailed) res.json({ ok: true })
  else res.status(502).json({ ok: false })
}
