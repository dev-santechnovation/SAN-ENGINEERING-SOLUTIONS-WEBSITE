import { useEffect } from 'react'
import { seo, type PageKey } from '../content/seo'
import { company } from '../content/site'

export function usePageMeta(key: PageKey) {
  useEffect(() => {
    const { title, description } = seo[key]
    document.title = title
    document.querySelector('meta[name="description"]')?.setAttribute('content', description)
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', title)
    document.querySelector('meta[property="og:description"]')?.setAttribute('content', description)

    const canonicalHref = `${company.url}${window.location.pathname}`
    let link = document.querySelector('link[rel="canonical"]')
    if (!link) {
      link = document.createElement('link')
      link.setAttribute('rel', 'canonical')
      document.head.appendChild(link)
    }
    link.setAttribute('href', canonicalHref)
  }, [key])
}
