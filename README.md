# SAN Engineering Solutions: MERN stack

| Layer | What |
|---|---|
| **M**ongoDB | Mongoose models in `server/models/`: `Submission` (contact, training and resume forms, with uploaded files) and `Opening` (job openings) |
| **E**xpress | `server/`: form endpoints, public `GET /api/openings`, token-protected `/api/admin/*`, and (in production) the prerendered site |
| **R**eact | `src/`: Vite + React 19 + Tailwind, prerendered to static HTML for SEO. `/admin` is the dashboard, `/careers` lists live openings |
| **N**ode | Runs the Express server (`tsx server/index.ts`) |

## Run locally

```bash
cp .env.example .env     # set MONGODB_URI and ADMIN_TOKEN (SMTP optional)
npm install
npm run dev:server       # API on :3001
npm run dev              # Vite on :5173, proxies /api to :3001
```

Open `http://localhost:5173/admin`, sign in with `ADMIN_TOKEN`, add job openings and read submissions.

## Behaviour

- A form post is **saved to MongoDB first**, then emailed if SMTP is configured. It succeeds if either worked, so a mail outage no longer loses messages.
- If MongoDB is down, forms fall back to email-only. If neither is configured, they return 503.
- `GET /api/health` reports `{ ok, db, mail, admin }`.
- Marketing copy (`src/content/*`) stays in the repo on purpose: it is prerendered at build time for SEO and does not need a database.

## Build and test

```bash
npm run build       # type check, client + SSR build, prerender
npm run test:api    # integration test against an in-memory MongoDB
npm start           # NODE_ENV=production serves dist/ and the API from one Node process
```

See `DEPLOYMENT.md` for the server setup.
