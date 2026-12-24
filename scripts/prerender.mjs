// Renders every page to static HTML after `vite build` and the SSR build.
import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

const root = process.cwd()
const dist = path.join(root, 'dist')
const { render, seo, company } = await import(pathToFileURL(path.join(root, 'dist-server', 'entry-server.js')).href)
const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8')

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

const org = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: company.name,
  url: company.url,
  logo: `${company.url}/san-logo.png`,
  email: company.email,
  slogan: company.tagline,
  address: company.offices.map((o) => ({
    '@type': 'PostalAddress',
    streetAddress: o.street,
    addressLocality: o.locality,
    addressRegion: 'Tamil Nadu',
    postalCode: o.postalCode,
    addressCountry: 'IN',
  })),
}

function page({ title, description, path: route, noindex }) {
  const url = company.url + (route === '/' ? '/' : route)
  const head = [
    noindex ? '<meta name="robots" content="noindex" />' : `<link rel="canonical" href="${url}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${esc(company.name)}" />`,
    `<meta property="og:title" content="${esc(title)}" />`,
    `<meta property="og:description" content="${esc(description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${company.url}/san-logo.png" />`,
    `<meta name="twitter:card" content="summary" />`,
    `<script type="application/ld+json">${JSON.stringify(org)}</script>`,
  ].join('\n    ')
  return (appHtml) =>
    template
      .replace(/<title>.*?<\/title>/s, `<title>${esc(title)}</title>`)
      .replace(/<meta name="description"[^>]*>/, `<meta name="description" content="${esc(description)}" />`)
      .replace('</head>', `    ${head}\n  </head>`)
      .replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`)
}

const urls = []
for (const p of Object.values(seo)) {
  const html = page(p)(render(p.path))
  const out = p.path === '/' ? path.join(dist, 'index.html') : path.join(dist, p.path.slice(1), 'index.html')
  fs.mkdirSync(path.dirname(out), { recursive: true })
  fs.writeFileSync(out, html)
  // the blog can be switched off in the admin, so it is not advertised in the sitemap
  if (p.path !== '/blogs') urls.push(company.url + (p.path === '/' ? '/' : p.path))
  console.log('prerendered', p.path)
}

// Admin shell: client-rendered only (no server HTML to hydrate), never indexed
fs.mkdirSync(path.join(dist, 'admin'), { recursive: true })
fs.writeFileSync(
  path.join(dist, 'admin', 'index.html'),
  page({ title: 'Admin / SAN Engineering Solutions', description: 'Admin', path: '/admin', noindex: true })(''),
)

// Shell for /blogs/<article>: client-rendered, because articles are added from the admin after the build
fs.writeFileSync(
  path.join(dist, 'blog-post.html'),
  template,
)

// 404 page (Nginx serves it with a 404 status)
fs.writeFileSync(
  path.join(dist, '404.html'),
  page({ title: 'Page not found / SAN Engineering Solutions', description: 'This page does not exist.', path: '/404', noindex: true })(render('/page-not-found')),
)

fs.writeFileSync(
  path.join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${u}</loc></url>`).join('\n')}\n</urlset>\n`,
)
console.log('wrote 404.html and sitemap.xml')
