import { useSearchParams } from 'react-router-dom'
import { z } from 'zod'
import { FormField, Honeypot, Req, RequiredNote } from './FormField'
import { useEnquiryForm } from '../lib/useEnquiryForm'
import type { Status } from '../lib/useEnquiryForm'
import { contactSchema, trainingSchema, resumeSchema, fileRules } from '../lib/schemas'
import { careerFields, contactPage, experienceTiers, failureText, needs, careersPage, trainingForm, clientHiring } from '../content/forms'
import { allIndustries, staffingModels } from '../content/sanData'
import { training } from '../content/training'

function SubmitButton({ status, children, onNavy }: { status: Status; children: string; onNavy?: boolean }) {
  return (
    <button
      type="submit"
      disabled={status === 'sending'}
      className={`btn inline-flex min-h-[48px] items-center justify-center rounded-[4px] px-7 text-[15px] font-semibold transition-colors disabled:cursor-wait disabled:opacity-70 ${
        onNavy ? 'bg-white text-navy hover:bg-pale' : 'bg-navy text-white hover:bg-blue'
      }`}
    >
      {status === 'sending' ? 'Sending…' : children}
      <span aria-hidden="true" className="btn-arrow ml-3">
        →
      </span>
    </button>
  )
}

function Result({ status, success }: { status: Status; success: string }) {
  return (
    <div aria-live="polite" role="status">
      {status === 'error' && (
        <p className="bg-pale p-4 font-semibold text-navy">{failureText}</p>
      )}
      {status === 'success' && <p className="bg-pale p-4 font-semibold text-navy">{success}</p>}
    </div>
  )
}

export function ContactForm() {
  const [params] = useSearchParams()
  const preset = params.get('type')
  const f = useEnquiryForm({
    endpoint: '/api/contact',
    schema: contactSchema,
    fileField: 'attachment',
    fileRule: fileRules.contact,
  })
  return (
    <form ref={f.formRef} onSubmit={f.onSubmit} noValidate className="relative grid gap-6">
      <RequiredNote />
      <fieldset aria-describedby={f.errors.need ? 'need-err' : undefined}>
        <legend className="mb-2 font-semibold">I need help with<Req /></legend>
        <div className="grid grid-cols-3 gap-0 border border-rule">
          {needs.map((n, i) => (
            <label key={n.value} className={`relative ${i ? 'border-l border-rule' : ''}`}>
              <input
                type="radio"
                name="need"
                value={n.value}
                defaultChecked={preset === n.value}
                className="peer sr-only"
              />
              <span className="flex min-h-[52px] cursor-pointer items-center justify-center px-2 text-center font-semibold transition-colors hover:bg-pale peer-checked:bg-navy peer-checked:text-white peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:-outline-offset-4 peer-focus-visible:outline-blue">
                {n.label}
              </span>
            </label>
          ))}
        </div>
        {f.errors.need && (
          <p id="need-err" className="mt-1.5 text-sm font-semibold text-navy">
            {f.errors.need}
          </p>
        )}
      </fieldset>
      <div className="grid gap-6 sm:grid-cols-2">
        <FormField label="Name" name="name" required autoComplete="name" error={f.errors.name} />
        <FormField label="Company" name="company" autoComplete="organization" error={f.errors.company} />
        <FormField
          label="Email"
          name="email"
          type="email"
          inputMode="email"
          required
          autoComplete="email"
          error={f.errors.email ? contactPage.emailError : undefined}
        />
        <FormField label="Phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" error={f.errors.phone} />
        <FormField label="Industry (optional)" name="industry" as="select" defaultValue="" error={f.errors.industry}>
          <option value="">Select industry</option>
          {allIndustries.map((ind) => (
            <option key={ind.slug} value={ind.name}>
              {ind.name}
            </option>
          ))}
        </FormField>
        <FormField label="Service required (optional)" name="serviceRequired" as="select" defaultValue="" error={f.errors.serviceRequired}>
          <option value="">Select service</option>
          {staffingModels.map((m) => (
            <option key={m.id} value={m.name}>
              {m.name}
            </option>
          ))}
          <option value="Technical Recruitment">Technical Recruitment</option>
          <option value="Engineering Design Services">Engineering Design Services</option>
          <option value="Training & Development">Training &amp; Development</option>
        </FormField>
        <FormField label="Number of positions (optional)" name="positions" inputMode="numeric" error={f.errors.positions} />
        <FormField label="Job / project location (optional)" name="jobLocation" error={f.errors.jobLocation} />
      </div>
      <FormField label="Message" name="message" as="textarea" required error={f.errors.message} />
      <FormField
        label="Attach a drawing or document (optional)"
        name="attachment"
        type="file"
        accept=".pdf,.docx,.png,.jpg,.jpeg,.step,.stp,.dwg"
        hint={fileRules.contact.label}
        error={f.errors.attachment}
      />
      <Honeypot />
      <Result status={f.status} success={contactPage.success} />
      <div>
        <SubmitButton status={f.status}>Send message</SubmitButton>
      </div>
    </form>
  )
}

export function TrainingForm({ program, onNavy }: { program?: string; onNavy?: boolean }) {
  const f = useEnquiryForm({ endpoint: '/api/training', schema: trainingSchema })
  const t = training
  return (
    <form
      key={program}
      ref={f.formRef}
      onSubmit={f.onSubmit}
      noValidate
      className={`relative grid gap-6 ${onNavy ? 'on-navy [&_label]:text-white' : ''}`}
    >
      <RequiredNote />
      <div className="grid gap-6 sm:grid-cols-2">
        <FormField label="Name" name="name" required autoComplete="name" error={f.errors.name} />
        <FormField label="Email" name="email" type="email" inputMode="email" required autoComplete="email" error={f.errors.email} />
        <FormField label="Phone" name="phone" type="tel" inputMode="tel" required autoComplete="tel" error={f.errors.phone} />
        <FormField label="Course" name="program" as="select" required defaultValue={program ?? ''} error={f.errors.program}>
          <option value="" disabled>
            Choose a course
          </option>
          {t.groups.map((g) => (
            <optgroup key={g.name} label={g.name}>
              {g.courses.map((c) => (
                <option key={c.slug} value={c.name}>
                  {c.name}
                </option>
              ))}
            </optgroup>
          ))}
          <option value={t.enquiry.customOption}>{t.enquiry.customOption}</option>
        </FormField>
        <div className="sm:col-span-2">
          <FormField label="I am a" name="audience" as="select" defaultValue={t.enquiry.audiences[0]}>
            {t.enquiry.audiences.map((a) => (
              <option key={a} value={a}>
                {a}
              </option>
            ))}
          </FormField>
        </div>
      </div>
      <Honeypot />
      <Result status={f.status} success={trainingForm.success} />
      <div>
        <SubmitButton status={f.status}>Send enquiry</SubmitButton>
      </div>
    </form>
  )
}

export function ResumeForm({ defaultField = '', job }: { defaultField?: string; job?: { id: string; title: string } | null }) {
  const f = useEnquiryForm({
    endpoint: '/api/resume',
    schema: resumeSchema,
    fileField: 'resume',
    fileRule: fileRules.resume,
    fileRequired: true,
  })
  return (
    <form key={`${defaultField}|${job?.id ?? ""}`} ref={f.formRef} onSubmit={f.onSubmit} noValidate className="relative grid gap-6">
      <RequiredNote />
      <div className="grid gap-6 sm:grid-cols-2">
        <FormField label="Name" name="name" required autoComplete="name" error={f.errors.name} />
        <FormField label="Email" name="email" type="email" inputMode="email" required autoComplete="email" error={f.errors.email} />
        <FormField label="Phone" name="phone" type="tel" inputMode="tel" required autoComplete="tel" error={f.errors.phone} />
        <FormField label="Field / Domain" name="field" as="select" required defaultValue={defaultField} error={f.errors.field}>
          <option value="" disabled>
            Choose a field
          </option>
          {careerFields.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </FormField>
      </div>

      {/* Interactive Work Experience pill selector matching old SAN Careers page */}
      <fieldset>
        <legend className="mb-2.5 font-semibold text-navy">Work experience</legend>
        <div className="flex flex-wrap gap-2.5">
          {experienceTiers.map((tier, i) => (
            <label key={tier} className="relative cursor-pointer">
              <input
                type="radio"
                name="experience"
                value={tier}
                defaultChecked={i === 0}
                className="peer sr-only"
              />
              <span className="inline-flex min-h-[42px] items-center rounded-[3px] border border-rule bg-slate-bg px-4 text-sm font-semibold text-ink transition hover:border-navy peer-checked:border-navy peer-checked:bg-navy peer-checked:text-white peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-blue">
                {tier}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <FormField
        label="Resume (PDF or DOCX)"
        name="resume"
        type="file"
        accept=".pdf,.docx"
        required
        hint={fileRules.resume.label}
        error={f.errors.resume}
      />

      {job && (
        <>
          <input type="hidden" name="job" value={job.title} />
          <input type="hidden" name="jobId" value={job.id} />
        </>
      )}
      <Honeypot />
      <Result status={f.status} success={careersPage.success} />
      <div>
        <SubmitButton status={f.status}>Send resume</SubmitButton>
      </div>
    </form>
  )
}

// Hiring requests also need the company name; general enquiries do not.
const hiringSchema = contactSchema.extend({ company: z.string().trim().min(1, 'Enter your company').max(200) })

export function ClientHiringForm() {
  const f = useEnquiryForm({ endpoint: '/api/contact', schema: hiringSchema, fileField: 'attachment', fileRule: fileRules.contact })
  return (
    <form ref={f.formRef} onSubmit={f.onSubmit} noValidate className="relative grid gap-6">
      <input type="hidden" name="need" value="staffing" />
      <input type="hidden" name="source" value="client-hiring" />
      <RequiredNote />
      <div className="grid gap-6 sm:grid-cols-2">
        <FormField label="Your name" name="name" required autoComplete="name" error={f.errors.name} />
        <FormField label="Company" name="company" required autoComplete="organization" error={f.errors.company} />
        <FormField label="Work email" name="email" type="email" inputMode="email" required autoComplete="email" error={f.errors.email ? contactPage.emailError : undefined} />
        <FormField label="Phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" error={f.errors.phone} />
        <FormField label="Hiring model" name="serviceRequired" as="select" defaultValue="" error={f.errors.serviceRequired}>
          <option value="">Select hiring model</option>
          {staffingModels.map((m) => (
            <option key={m.id} value={m.name}>
              {m.name}
            </option>
          ))}
          <option value="Technical Recruitment">Technical Recruitment</option>
        </FormField>
        <FormField label="Industry" name="industry" as="select" defaultValue="" error={f.errors.industry}>
          <option value="">Select industry</option>
          {allIndustries.map((ind) => (
            <option key={ind.slug} value={ind.name}>
              {ind.name}
            </option>
          ))}
        </FormField>
        <FormField label="Number of positions" name="positions" inputMode="numeric" error={f.errors.positions} />
        <FormField label="Job location" name="jobLocation" error={f.errors.jobLocation} />
      </div>
      <FormField label="Roles, skills and timeline" name="message" as="textarea" required error={f.errors.message} />
      <FormField
        label="Attach a job description (optional)"
        name="attachment"
        type="file"
        accept=".pdf,.docx,.png,.jpg,.jpeg"
        hint={fileRules.contact.label}
        error={f.errors.attachment}
      />
      <Honeypot />
      <Result status={f.status} success={clientHiring.success} />
      <div>
        <SubmitButton status={f.status}>Send hiring request</SubmitButton>
      </div>
    </form>
  )
}
