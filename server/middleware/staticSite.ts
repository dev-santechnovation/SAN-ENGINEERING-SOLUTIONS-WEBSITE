import fs from 'node:fs'
import path from 'node:path'
import express from 'express'
import type { Express } from 'express'

/** Optional: serve the prerendered website (dist/) from Node too, so one process is enough without Nginx. */
export function serveWebsite(app: Express) {
  const dist = path.resolve(process.cwd(), 'dist')
  const notFound = path.join(dist, '404.html')
  app.use(
    express.static(dist, {
      index: 'index.html',
      setHeaders: (res, p) => p.includes(`${path.sep}assets${path.sep}`) && res.set('Cache-Control', 'public, max-age=31536000, immutable'),
    }),
  )
  // Blog articles are written after the build: serve the empty app shell and let the browser load the article.
  const post = path.join(dist, 'blog-post.html')
  app.get('/blogs/:slug', (_req, res, next) => (fs.existsSync(post) ? res.sendFile(post) : next()))
  // These pages are now sections of the Engineering page.
  for (const old of ['product-development', 'design-support', 'data-conversion', 'odc']) {
    app.get(`/${old}`, (_req, res) => res.redirect(301, `/engineering-services#${old}`))
  }
  app.get('/training-services', (_req, res) => res.redirect(301, '/'))
  app.use((_req, res) => {
    res.status(404)
    if (fs.existsSync(notFound)) res.sendFile(notFound)
    else res.end()
  })
}
