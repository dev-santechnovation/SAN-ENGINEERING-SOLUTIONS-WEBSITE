import { useEffect, useRef, useState } from 'react'
import { useSearchParams, Link } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowLeft, ArrowRight, Check, Loader2, Paperclip } from 'lucide-react'
import { allIndustries } from '../../content/sanData'
import { engineering } from '../../content/engineering'
import { contactSchema, fileRules, checkFile } from '../../lib/schemas'
import { Req, RequiredNote } from '../FormField'

type Need = 'engineering' | 'staffing' | 'training'
const NEEDS: { v: Need; label: string; hint: string }[] = [
  { v: 'engineering', label: 'Engineering', hint: 'Design, analysis, data conversion, PLM' },
  { v: 'staffing', label: 'Workforce', hint: 'Contract, permanent, contract-to-hire, ODC' },
  { v: 'training', label: 'Training', hint: 'Programs for engineers and institutions' },
]
const SERVICES: Record<Need, string[]> = {
  engineering: [...engineering.services.map((s) => s.title), 'Data conversion', 'Not sure yet'],
  staffing: ['Permanent staffing', 'Contract staffing', 'Contract-to-hire', 'Offshore development centre (ODC)', 'Recruitment process outsourcing', 'Not sure yet'],
  training: ['CAD / CAE', 'Embedded systems', 'VLSI', 'Full-stack software', 'Corporate training', 'Not sure yet'],
}
const RELATED: Record<Need, [string, string][]> = {
  engineering: [['Engineering services', '/engineering-services'], ['Product development', '/engineering-services#product-development'], ['Design & support', '/engineering-services#design-support']],
  staffing: [['Workforce solutions', '/staffing-solutions'], ['Careers (employers)', '/careers?track=client']],
  training: [['Training services', '/training-services']],
}
const TIMELINES = ['Within 1 month', '1–3 months', '3–6 months', 'More than 6 months', 'Not decided']
const BUDGETS = ['Prefer to discuss', 'Under ₹5 lakh', '₹5–25 lakh', '₹25 lakh – ₹1 crore', 'Above ₹1 crore']
const STEPS = ['Industry', 'Service', 'Details', 'Timeline', 'Contact', 'Review']

interface Data {
  industry: string; need: Need | ''; serviceRequired: string; message: string
  timeline: string; budget: string
  name: string; company: string; email: string; phone: string; consent: boolean
  file: File | null; website: string
}
const blank: Data = { industry: '', need: '', serviceRequired: '', message: '', timeline: '', budget: '', name: '', company: '', email: '', phone: '', consent: false, file: null, website: '' }

/**
 * Smart project enquiry wizard (6 steps). Submits to the existing POST /api/contact contract (multipart),
 * with timeline and budget appended to the message text so the API schema is unchanged.
 */
export function ProjectWizard() {
  const [params] = useSearchParams()
  const reduce = useReducedMotion()
  const [step, setStep] = useState(0)
  const dir = useRef(1)
  const [d, setD] = useState<Data>(() => {
    const t = params.get('type')
    const ind = allIndustries.find((i) => i.slug === params.get('industry'))
    return { ...blank, need: t === 'engineering' || t === 'staffing' || t === 'training' ? t : '', industry: ind?.name ?? '' }
  })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')
  const [serverMsg, setServerMsg] = useState('')
  const head = useRef<HTMLHeadingElement>(null)
  const set = <K extends keyof Data>(k: K, v: Data[K]) => { setD((p) => ({ ...p, [k]: v })); setErrors((e) => ({ ...e, [k]: '' })) }

  useEffect(() => { head.current?.focus({ preventScroll: true }) }, [step])

  function validate(s: number): Record<string, string> {
    const e: Record<string, string> = {}
    if (s === 0 && !d.industry) e.industry = 'Choose an industry, or “Other / not sure”'
    if (s === 1) { if (!d.need) e.need = 'Choose what you need help with'; if (d.need && !d.serviceRequired) e.serviceRequired = 'Choose a service, or “Not sure yet”' }
    if (s === 2) {
      if (d.message.trim().length < 10) e.message = 'Describe the requirement in at least a sentence'
      if (d.file) { const m = checkFile(d.file.name, d.file.size, fileRules.contact); if (m) e.file = m }
    }
    if (s === 4) {
      if (!d.name.trim()) e.name = 'Enter your name'
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(d.email.trim())) e.email = 'Enter an email address like name@company.com'
      if (d.phone && !/^[0-9+()\-\s]{7,20}$/.test(d.phone)) e.phone = 'Enter a phone number'
      if (!d.consent) e.consent = 'Please confirm you agree to be contacted about this enquiry'
    }
    return e
  }
  const go = (n: number) => { dir.current = n > step ? 1 : -1; setStep(n) }
  const next = () => { const e = validate(step); setErrors(e); if (Object.keys(e).length) { document.querySelector<HTMLElement>('[data-err]')?.focus(); return } go(step + 1) }

  async function submit() {
    if (status === 'sending') return // duplicate-submission guard
    for (const s of [0, 1, 2, 4]) { const e = validate(s); if (Object.keys(e).length) { setErrors(e); go(s); return } }
    const message = [d.message.trim(), '', '— Project details —', `Industry: ${d.industry}`, `Timeline: ${d.timeline || 'Not specified'}`, `Budget: ${d.budget || 'Not specified'}`].join('\n')
    const values = { need: d.need, name: d.name, company: d.company, email: d.email, phone: d.phone, industry: d.industry, serviceRequired: d.serviceRequired, message, website: d.website }
    const parsed = contactSchema.safeParse(values)
    if (!parsed.success) { setErrors({ form: parsed.error.issues[0]?.message ?? 'Please check your details' }); return }
    const fd = new FormData()
    Object.entries(values).forEach(([k, v]) => fd.append(k, v ?? ''))
    if (d.file) fd.append('attachment', d.file)
    setStatus('sending'); setServerMsg('')
    try {
      const ctl = new AbortController(); const t = setTimeout(() => ctl.abort(), 30000)
      const res = await fetch('/api/contact', { method: 'POST', body: fd, signal: ctl.signal })
      clearTimeout(t)
      const json = (await res.json().catch(() => null)) as { ok?: boolean; errors?: Record<string, string>; error?: string } | null
      if (res.ok && json?.ok) { setStatus('success'); return }
      if (json?.errors) setErrors(json.errors)
      setServerMsg(json?.error || 'We could not send your message. Your answers are saved. Please try again, or email us.')
      setStatus('error')
    } catch {
      setServerMsg('Network problem. Your answers are saved. Please try again, or email us.')
      setStatus('error')
    }
  }

  const pill = (on: boolean) => `cursor-pointer border px-4 py-3 text-left text-[15px] font-semibold transition-colors peer-focus-visible:outline-2 peer-focus-visible:outline-blue ${on ? 'border-navy bg-navy text-white' : 'border-rule bg-white text-ink hover:border-blue'}`
  const inp = (k: string) => `min-h-[50px] w-full border bg-white px-4 text-ink focus:border-blue focus:outline-none ${errors[k] ? 'border-danger' : 'border-rule'}`
  const Err = ({ k }: { k: string }) => errors[k] ? <p id={`${k}-err`} data-err tabIndex={-1} role="alert" className="mt-1.5 text-sm font-semibold text-danger">{errors[k]}</p> : null
  const variants = reduce ? { enter: { opacity: 0 }, center: { opacity: 1 }, exit: { opacity: 0 } } : { enter: (x: number) => ({ opacity: 0, x: 40 * x }), center: { opacity: 1, x: 0 }, exit: (x: number) => ({ opacity: 0, x: -40 * x }) }

  if (status === 'success') {
    return (
      <div role="status" className="border border-success/40 bg-white p-8 text-center">
        <motion.span initial={reduce ? false : { scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 260, damping: 16 }} className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-success text-white"><Check className="h-8 w-8" /></motion.span>
        <h3 className="mt-5 font-display text-2xl font-extrabold">Enquiry received</h3>
        <p className="mx-auto mt-2 max-w-md text-steel">Thank you, {d.name.split(' ')[0]}. Our team will reply to {d.email}.</p>
        {d.need && <p className="mt-6 mono-label text-blue">While you wait</p>}
        <div className="mt-2 flex flex-wrap justify-center gap-3">{d.need && RELATED[d.need].map(([l, to]) => <Link key={to} to={to} className="cta cta--light">{l}</Link>)}</div>
      </div>
    )
  }

  return (
    <form onSubmit={(e) => { e.preventDefault(); if (step === 5) void submit(); else next() }} noValidate aria-label="Project enquiry">
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" value={d.website} onChange={(e) => set('website', e.target.value)} className="absolute -left-[9999px] h-0 w-0 opacity-0" />
      <div className="mb-4"><RequiredNote /></div>
      {/* progress */}
      <div className="mb-8" aria-label={`Step ${step + 1} of ${STEPS.length}: ${STEPS[step]}`}>
        <div className="flex justify-between">
          {STEPS.map((s, i) => (
            <button key={s} type="button" disabled={i > step} onClick={() => go(i)} className={`mono-label flex-1 pb-2 text-left text-[12px] ${i === step ? 'text-blue' : i < step ? 'text-ink' : 'text-steel'}`}>
              <span className="hidden sm:inline">{String(i + 1).padStart(2, '0')} · {s}</span><span className="sm:hidden">{i + 1}</span>
            </button>
          ))}
        </div>
        <div className="h-1 bg-rule"><motion.div className="h-full bg-amber" animate={{ width: `${((step + 1) / STEPS.length) * 100}%` }} transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }} /></div>
      </div>

      <div className="min-h-[300px]" aria-live="polite">
        <AnimatePresence mode="wait" custom={dir.current} initial={false}>
          <motion.div key={step} custom={dir.current} variants={variants} initial="enter" animate="center" exit="exit" transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}>
            <h3 ref={head} tabIndex={-1} className="font-display text-2xl font-extrabold outline-none sm:text-3xl">
              {['Which industry is this for?', 'What do you need?', 'Tell us about the requirement', 'Timeline and budget', 'How can we reach you?', 'Review and send'][step]}{step < 2 && <Req />}
            </h3>

            {step === 0 && (
              <fieldset className="mt-6"><legend className="sr-only">Industry</legend>
                <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                  {[...allIndustries.map((i) => i.name), 'Other / not sure'].map((n) => (
                    <label key={n} className="relative"><input type="radio" name="industry" value={n} checked={d.industry === n} onChange={() => set('industry', n)} className="peer sr-only" /><span className={`block ${pill(d.industry === n)}`}>{n}</span></label>
                  ))}
                </div><Err k="industry" />
              </fieldset>
            )}

            {step === 1 && (
              <div className="mt-6 space-y-6">
                <fieldset><legend className="sr-only">Need</legend>
                  <div className="grid gap-2 sm:grid-cols-3">
                    {NEEDS.map((n) => (
                      <label key={n.v} className="relative"><input type="radio" name="need" value={n.v} checked={d.need === n.v} onChange={() => { set('need', n.v); set('serviceRequired', '') }} className="peer sr-only" />
                        <span className={`block ${pill(d.need === n.v)}`}>{n.label}<span className={`mt-1 block text-[14px] font-normal ${d.need === n.v ? 'text-white/75' : 'text-steel'}`}>{n.hint}</span></span></label>
                    ))}
                  </div><Err k="need" />
                </fieldset>
                {d.need && (
                  <fieldset><legend className="mb-2 font-semibold">Service<Req /></legend>
                    <div className="grid gap-2 sm:grid-cols-2">
                      {SERVICES[d.need].map((s) => (
                        <label key={s} className="relative"><input type="radio" name="service" value={s} checked={d.serviceRequired === s} onChange={() => set('serviceRequired', s)} className="peer sr-only" /><span className={`block ${pill(d.serviceRequired === s)}`}>{s}</span></label>
                      ))}
                    </div><Err k="serviceRequired" />
                    <p className="mt-4 text-sm text-steel">You might also want: {RELATED[d.need].map(([l, to], i) => <span key={to}>{i ? ', ' : ''}<Link to={to} className="font-semibold text-blue underline">{l}</Link></span>)}</p>
                  </fieldset>
                )}
              </div>
            )}

            {step === 2 && (
              <div className="mt-6 space-y-5">
                <div><label htmlFor="w-msg" className="mb-1.5 block font-semibold">Project requirements<Req /></label>
                  <textarea id="w-msg" rows={6} value={d.message} onChange={(e) => set('message', e.target.value)} aria-invalid={!!errors.message} aria-describedby={errors.message ? 'message-err' : undefined} placeholder="What are you building or hiring for? Roles, scope, tools, location…" className={`w-full border bg-white p-4 text-ink focus:border-blue focus:outline-none ${errors.message ? 'border-danger' : 'border-rule'}`} /><Err k="message" /></div>
                <div><label htmlFor="w-file" className="mb-1.5 flex items-center gap-2 font-semibold"><Paperclip className="h-4 w-4" />Attachment <span className="font-normal text-steel">(optional · {fileRules.contact.label})</span></label>
                  <input id="w-file" type="file" accept=".pdf,.docx,.png,.jpg,.jpeg,.step,.stp,.dwg" onChange={(e) => set('file', e.target.files?.[0] ?? null)} className="block w-full text-sm file:mr-4 file:border-0 file:bg-navy file:px-4 file:py-2.5 file:font-semibold file:text-white" /><Err k="file" /></div>
              </div>
            )}

            {step === 3 && (
              <div className="mt-6 grid gap-8 sm:grid-cols-2">
                <fieldset><legend className="mb-2 font-semibold">Expected timeline <span className="font-normal text-steel">(optional)</span></legend><div className="grid gap-2">{TIMELINES.map((t) => <label key={t} className="relative"><input type="radio" name="timeline" checked={d.timeline === t} onChange={() => set('timeline', t)} className="peer sr-only" /><span className={`block ${pill(d.timeline === t)}`}>{t}</span></label>)}</div></fieldset>
                <fieldset><legend className="mb-2 font-semibold">Budget range <span className="font-normal text-steel">(optional)</span></legend><div className="grid gap-2">{BUDGETS.map((t) => <label key={t} className="relative"><input type="radio" name="budget" checked={d.budget === t} onChange={() => set('budget', t)} className="peer sr-only" /><span className={`block ${pill(d.budget === t)}`}>{t}</span></label>)}</div></fieldset>
              </div>
            )}

            {step === 4 && (
              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                {([['name', 'Your name', 'text', 'name'], ['company', 'Company (optional)', 'text', 'organization'], ['email', 'Work email', 'email', 'email'], ['phone', 'Phone (optional)', 'tel', 'tel']] as const).map(([k, label, type, ac]) => (
                  <div key={k}><label htmlFor={`w-${k}`} className="mb-1.5 block font-semibold">{label}{(k === 'name' || k === 'email') && <Req />}</label>
                    <input id={`w-${k}`} type={type} autoComplete={ac} value={d[k]} onChange={(e) => set(k, e.target.value)} aria-invalid={!!errors[k]} aria-describedby={errors[k] ? `${k}-err` : undefined} className={inp(k)} /><Err k={k} /></div>
                ))}
                <div className="sm:col-span-2"><label className="flex cursor-pointer items-start gap-3 text-sm text-steel"><input type="checkbox" checked={d.consent} onChange={(e) => set('consent', e.target.checked)} aria-invalid={!!errors.consent} className="mt-1 h-4 w-4 accent-blue" /><span>I agree that SAN Engineering Solutions may contact me about this enquiry. Details are used only to respond and are not shared.<Req /></span></label><Err k="consent" /></div>
              </div>
            )}

            {step === 5 && (
              <div className="mt-6">
                <dl className="grid gap-px border border-rule bg-rule text-[15px] sm:grid-cols-2">
                  {([['Industry', d.industry], ['Need', NEEDS.find((n) => n.v === d.need)?.label], ['Service', d.serviceRequired], ['Timeline', d.timeline || '—'], ['Budget', d.budget || '—'], ['Name', d.name], ['Company', d.company || '—'], ['Email', d.email], ['Phone', d.phone || '—'], ['Attachment', d.file?.name || '—']] as const).map(([k, v]) => (
                    <div key={k} className="bg-white p-3"><dt className="mono-label text-[12px] text-blue">{k}</dt><dd className="mt-0.5 break-words text-ink">{v}</dd></div>
                  ))}
                  <div className="bg-white p-3 sm:col-span-2"><dt className="mono-label text-[12px] text-blue">Requirements</dt><dd className="mt-0.5 whitespace-pre-wrap text-ink">{d.message}</dd></div>
                </dl>
                {errors.form && <p role="alert" data-err tabIndex={-1} className="mt-3 font-semibold text-danger">{errors.form}</p>}
                {status === 'error' && <p role="alert" className="mt-4 border border-danger/40 bg-danger/5 p-3 font-semibold text-danger">{serverMsg}</p>}
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="mt-8 flex items-center justify-between gap-3 border-t border-rule pt-5">
        <button type="button" onClick={() => go(step - 1)} disabled={step === 0 || status === 'sending'} className="inline-flex items-center gap-2 px-2 py-3 font-semibold text-steel hover:text-ink disabled:invisible"><ArrowLeft className="h-4 w-4" />Back</button>
        {step < 5 ? (
          <button type="submit" className="cta cta--primary">Next <ArrowRight className="cta-arrow h-4 w-4" /></button>
        ) : (
          <button type="submit" disabled={status === 'sending'} className="cta cta--primary disabled:opacity-70">{status === 'sending' ? (<><Loader2 className="h-4 w-4 animate-spin" />Sending…</>) : status === 'error' ? 'Try again' : (<>Send enquiry <ArrowRight className="cta-arrow h-4 w-4" /></>)}</button>
        )}
      </div>
    </form>
  )
}
