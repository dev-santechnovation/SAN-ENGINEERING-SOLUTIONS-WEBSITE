import { useSyncExternalStore } from 'react'
import { company } from '../content/site'
import { testimonials as defaultTestimonials } from '../content/testimonials'

export interface Testimonial {
  quote: string
  by: string
  visible: boolean
}
export interface Leadership {
  name: string
  title: string
  bio: string
  photo: string
}

export const defaultLeadership: Leadership = {
  name: 'Senthilkumar V S',
  title: 'Founder & CEO',
  photo: '/images/founder-ceo.webp',
  bio: [
    'Senthilkumar V S is the founder and CEO of SAN Engineering Solutions, where he oversees business operations, technology and overall strategy. SAN is an integrated provider of engineering, technology, training and staffing solutions.',
    'He holds a degree in mechanical engineering and has over 25 years of experience in top MNCs across engineering design and project management. He began as a senior engineer at Bharat Electronics Limited, then Twin City Fan Companies, advanced to Assistant Engineer and Lead Engineer roles at Automotive Robotics India and SIVA Wind Turbine India, and joined Onward Technologies as a Project Manager before launching SAN Engineering Solutions.',
    'In 2017 he became Managing Director, leading the expansion into training, staffing and engineering solutions. He speaks at academic and commercial gatherings and coaches businesspeople and students on their careers.',
  ].join('\n\n'),
}

const defaultContact = {
  email: company.email as string,
  phones: [...company.phones] as string[],
  hours: company.hours as string,
  gstin: company.gstin as string,
  offices: company.offices.map((o) => ({ city: o.city as string, street: o.street as string, locality: o.locality as string, postalCode: o.postalCode as string })),
}
export type ContactContent = typeof defaultContact

export const siteDefaults = {
  contact: defaultContact,
  testimonials: defaultTestimonials.map((t) => ({ quote: t.quote as string, by: t.by as string, visible: true })) as Testimonial[],
  leadership: defaultLeadership,
}

let state = { testimonials: siteDefaults.testimonials, leadership: siteDefaults.leadership }
const listeners = new Set<() => void>()
const subscribe = (l: () => void) => (listeners.add(l), () => void listeners.delete(l))

function applyContact(c: ContactContent) {
  const target = company as unknown as Record<string, unknown>
  target.email = c.email
  target.phones = c.phones
  target.hours = c.hours
  target.gstin = c.gstin ?? ''
  target.offices = c.offices.map((o) => ({
    ...o,
    lines: `${o.street}, ${o.locality} ${o.postalCode}`.replace(/\s+/g, ' ').trim(),
  }))
}

/** Components that show editable content call this so they re-render once the admin's edits arrive. */
export function useSiteContent() {
  return useSyncExternalStore(subscribe, () => state, () => state)
}

/** Browser only: pull the content edited in /admin and layer it over the built-in text. */
export async function loadSiteContent() {
  try {
    const res = await fetch('/api/content', { cache: 'no-cache' })
    if (!res.ok) return
    const { content } = (await res.json()) as { content?: Partial<Record<'contact' | 'testimonials' | 'leadership', unknown>> }
    if (!content) return
    if (content.contact) applyContact(content.contact as ContactContent)
    state = {
      testimonials: Array.isArray(content.testimonials) ? (content.testimonials as Testimonial[]).filter((t) => t.visible) : state.testimonials,
      leadership: (content.leadership as Leadership) ?? state.leadership,
    }
    listeners.forEach((l) => l())
  } catch {
    /* the built-in content stays */
  }
}
