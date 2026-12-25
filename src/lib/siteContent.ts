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
  name: 'Senthilkumar V S, B.E.',
  title: 'Founder and CEO of SAN Group of Companies',
  photo: '/images/founder-ceo.webp',
  bio: [
    'Senthilkumar V S is the founder and CEO of SAN Engineering Solutions. He looks after business operations, technology and overall planning. SAN provides engineering, technology, training and staffing services.',
    'He holds a degree in mechanical engineering and has over 25 years of experience across engineering design and project management. He started at Bharat Electronics Limited as an Engineer Trainee and then Contract Engineer (2002 to 2005), was a Senior Engineer at Twin City Fan Companies (2005 to 2007), Lead Engineer at SIVA Wind Turbine India (2008 to 2010), Assistant Manager at Automotive Robotics India (2010 to 2015) and Project Manager for Strategic Accounts at Onward Technologies (2015 to 2017).',
    'He has led SAN Engineering Solutions since December 2017. He is also a Director of SAN Planners and Building Designs (since 2024) and SAN Technovation Pvt Ltd (since 2025). He speaks at college and business events and guides business people and students on their careers.',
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
  blog: { enabled: false },
}

let state = { testimonials: siteDefaults.testimonials, leadership: siteDefaults.leadership, blog: siteDefaults.blog }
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
    const { content } = (await res.json()) as { content?: Partial<Record<'contact' | 'testimonials' | 'leadership' | 'blog', unknown>> }
    if (!content) return
    if (content.contact) applyContact(content.contact as ContactContent)
    state = {
      testimonials: Array.isArray(content.testimonials) ? (content.testimonials as Testimonial[]).filter((t) => t.visible) : state.testimonials,
      leadership: (content.leadership as Leadership) ?? state.leadership,
      blog: (content.blog as { enabled: boolean }) ?? state.blog,
    }
    listeners.forEach((l) => l())
  } catch {
    /* the built-in content stays */
  }
}
