import { useEffect } from 'react'

const MIN_MS = 1800 // long enough for the logo animation to be seen
const MAX_MS = 3500 // never hold the page for a slow image

/**
 * Dismisses the loading screen. Its markup lives in index.html (#boot) so it
 * shows from the first paint, before any JavaScript has arrived.
 */
export function Preloader() {
  useEffect(() => {
    const boot = document.getElementById('boot')
    if (!boot) return
    let timer
    const hide = () => {
      window.clearTimeout(timer)
      timer = window.setTimeout(() => {
        boot.classList.add('boot--out')
        timer = window.setTimeout(() => boot.remove(), 450)
      }, Math.max(0, MIN_MS - performance.now()))
    }
    if (document.readyState === 'complete') hide()
    else {
      window.addEventListener('load', hide, { once: true })
      timer = window.setTimeout(hide, MAX_MS)
    }
    return () => {
      window.clearTimeout(timer)
      window.removeEventListener('load', hide)
    }
  }, [])

  return null
}
