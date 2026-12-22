import { Router } from 'express'
import { contactSchema, trainingSchema, resumeSchema, fileRules } from '../../src/lib/schemas.ts'
import { formUpload } from '../middleware/formUpload.ts'
import { submitForm } from '../controllers/forms.controller.ts'

// The schemas are shared with the website (src/lib/schemas.ts), so the browser and the server validate identically.
export const formsRouter = Router()

formsRouter.post(
  '/contact',
  ...formUpload('attachment', fileRules.contact),
  submitForm({
    kind: 'contact',
    schema: contactSchema,
    subject: (v) =>
      v.source === 'client-hiring'
        ? `Client hiring enquiry: ${v.name}${v.company ? ` (${v.company})` : ''}`
        : `Website enquiry (${v.need}): ${v.name}`,
    fileField: 'attachment',
    rule: fileRules.contact,
  }),
)

formsRouter.post(
  '/training',
  ...formUpload(),
  submitForm({ kind: 'training', schema: trainingSchema, subject: (v) => `Training enquiry: ${v.program}` }),
)

formsRouter.post(
  '/resume',
  ...formUpload('resume', fileRules.resume),
  submitForm({
    kind: 'resume',
    schema: resumeSchema,
    subject: (v) => `Resume: ${v.name} (${v.field})${v.job ? ` for ${v.job}` : ''}`,
    fileField: 'resume',
    rule: fileRules.resume,
    fileRequired: true,
  }),
)
