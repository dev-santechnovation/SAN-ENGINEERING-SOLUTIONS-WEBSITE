import { useId } from 'react'
import type { ReactNode } from 'react'

interface Props {
  label: string
  name: string
  as?: 'input' | 'textarea' | 'select'
  type?: string
  required?: boolean
  error?: string
  hint?: string
  accept?: string
  defaultValue?: string
  autoComplete?: string
  inputMode?: 'tel' | 'email' | 'numeric' | 'text'
  children?: ReactNode
}

/** Red star for a mandatory field, read out as "(required)". */
export function Req() {
  return (
    <>
      <span aria-hidden="true" className="ml-1 text-danger [.on-navy_&]:text-[#ff8a80]">*</span>
      <span className="sr-only"> (required)</span>
    </>
  )
}

export function RequiredNote() {
  return (
    <p className="caption">
      <span aria-hidden="true" className="text-danger [.on-navy_&]:text-[#ff8a80]">*</span> Required field
    </p>
  )
}

const field =
  'w-full border border-rule bg-white px-4 text-ink transition-colors focus:border-2 focus:border-blue focus:outline-none aria-[invalid=true]:border-2 aria-[invalid=true]:border-navy'

export function FormField({ label, name, as = 'input', required, error, hint, children, ...rest }: Props) {
  const id = useId()
  const errId = `${id}-err`
  const hintId = `${id}-hint`
  const common = {
    id,
    name,
    required,
    'aria-invalid': error ? true : undefined,
    'aria-describedby': [error ? errId : '', hint ? hintId : ''].filter(Boolean).join(' ') || undefined,
  }
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block font-semibold">
        {label}
        {required ? <Req /> : null}
      </label>
      {as === 'textarea' ? (
        <textarea {...common} defaultValue={rest.defaultValue} className={`${field} min-h-36 py-3`} />
      ) : as === 'select' ? (
        <select {...common} defaultValue={rest.defaultValue} className={`${field} h-[52px]`}>
          {children}
        </select>
      ) : (
        <input
          {...common}
          {...rest}
          className={`${field} h-[52px] ${rest.type === 'file' ? 'py-3.5 text-sm file:mr-4 file:border-0 file:bg-pale file:px-3 file:py-1 file:font-semibold file:text-navy' : ''}`}
        />
      )}
      {hint && !error && (
        <p id={hintId} className="caption mt-1.5">
          {hint}
        </p>
      )}
      {error && (
        <p id={errId} className="mt-1.5 text-sm font-semibold text-navy">
          {error}
        </p>
      )}
    </div>
  )
}

/** Honeypot: hidden from people and assistive tech, bots fill it in. */
export function Honeypot() {
  return (
    <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
      <label>
        Website
        <input type="text" name="website" tabIndex={-1} autoComplete="off" />
      </label>
    </div>
  )
}
