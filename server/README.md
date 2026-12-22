# SAN Engineering Solutions: API (server)

The website is the **client** (`src/`, React + Vite). This folder is the **server**: an Express API with MongoDB.
In development Vite proxies `/api` to this server; in production `NODE_ENV=production` also serves the built site from `dist/`.

```
server/
  index.ts              starts the server (loads .env, connects MongoDB, listens)
  app.ts                builds the Express app: rate limit -> /api routes -> website -> error handler
  config/
    env.ts              every environment variable, read in one place
    db.ts               MongoDB connection and dbReady()
  routes/               URL -> middleware -> controller, nothing else
    index.ts            mounts everything under /api
    health / openings / content / forms / admin .routes.ts
  controllers/          HTTP only: read the request, call services, send the response
    health, openings, content, forms .controller.ts
    admin/              auth, overview, submissions, openings, content .controller.ts
  services/             the actual work, no Express types needed
    session (JWT), password (scrypt), audit, submissions (filters, CSV),
    forms (store + email), mail, careerFeed (Career Connect AI + ATS)
  middleware/           requireAdmin, requireDb, validate (zod), rate limiters,
                        formUpload (multer), errorHandler, staticSite
  validators/           zod schemas for admin input (public form schemas are shared with the website in src/lib/schemas.ts)
  models/               Mongoose: Submission, Opening, Content, Media, AdminSetting, Audit
  utils/                crypto helpers, HttpError
```

## Request flow

`request -> routes/*.routes.ts -> middleware (auth, db, validate) -> controller -> service -> model -> JSON`

Errors: throw `new HttpError(status, message)` anywhere; `middleware/errorHandler.ts` turns it into `{ ok: false, error }`.
Express 5 forwards errors from async handlers automatically, so controllers need no try/catch.

## Public API

| Method | Path | What |
|---|---|---|
| GET | /api/health | database, mail and admin status |
| GET | /api/openings | jobs created in admin + live jobs from the career feeds |
| GET | /api/content | site content edited in admin |
| GET | /api/media/:id | an image uploaded from admin |
| POST | /api/contact, /api/training, /api/resume | the website forms |

## Admin API (`/api/admin`, needs `Authorization: Bearer <session JWT>`)

`POST /login` · `GET /summary` · `GET /activity` · `GET /backup` · `GET /feed-openings` ·
`GET|PATCH|DELETE /submissions[/:id]` · `GET /submissions-export` · `GET /submissions/:id/file` · `POST /submissions/:id/reply` ·
`GET|POST|PUT|DELETE /openings[/:id]` · `GET|PUT|DELETE /content[/:key]` · `POST /media` · `POST /change-password`

## Run

`npm run dev:all` (API + website) · `npm run server` (API only) · `npm run test:api` · `npm run build`

Environment variables are listed in `.env.example`.
