import { useRef, useState } from 'react'
import type { FormEvent } from 'react'
import type { ZodType } from 'zod'
import { checkFile } from './schemas'

type FileRule = { exts: readonly string[]; maxBytes: number; label: string }

interface Options {
  endpoint: string
  schema: ZodType
  fileField?: string
  fileRule?: FileRule
  fileRequired?: boolean
}

export type Status = 'idle' | 'sending' | 'success' | 'error'

/**
 * Validates in the browser, posts as multipart form data, and keeps typed
 * values when sending fails (the form is never reset on error).
 */
export function useEnquiryForm({ endpoint, schema, fileField, fileRule, fileRequired }: Options) {
  const formRef = useRef<HTMLFormElement>(null)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [status, setStatus] = useState<Status>('idle')

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const fd = new FormData(form)
    const values: Record<string, string> = {}
    fd.forEach((v, k) => {
      if (typeof v === 'string') values[k] = v
    })

    const found: Record<string, string> = {}
    const parsed = schema.safeParse(values)
    if (!parsed.success) {
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] ?? '')
        if (key && !found[key]) found[key] = issue.message
      }
    }
    if (fileField && fileRule) {
      const f = fd.get(fileField)
      if (f instanceof File && f.size > 0) {
        const msg = checkFile(f.name, f.size, fileRule)
        if (msg) found[fileField] = msg
      } else if (fileRequired) {
        found[fileField] = `Attach your file: ${fileRule.label}`
      }
    }
    setErrors(found)
    const firstKey = Object.keys(found)[0]
    if (firstKey) {
      form.querySelector<HTMLElement>(`[name="${firstKey}"]`)?.focus()
      return
    }

    setStatus('sending')
    try {
      const ctl = new AbortController()
      const timer = setTimeout(() => ctl.abort(), 30000)
      const res = await fetch(endpoint, { method: 'POST', body: fd, signal: ctl.signal })
      clearTimeout(timer)
      const json = (await res.json().catch(() => null)) as { ok?: boolean; errors?: Record<string, string> } | null
      if (res.ok && json?.ok) {
        setStatus('success')
        form.reset()
      } else {
        if (json?.errors) setErrors(json.errors)
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  return { formRef, errors, status, onSubmit }
}
