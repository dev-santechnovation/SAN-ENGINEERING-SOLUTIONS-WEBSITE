import express from 'express'
import { env } from './config/env.ts'
import { formLimiter } from './middleware/rateLimiters.ts'
import { errorHandler } from './middleware/errorHandler.ts'
import { serveWebsite } from './middleware/staticSite.ts'
import { apiRouter } from './routes/index.ts'

export function createApp({ serveStatic = env.isProduction } = {}) {
  const app = express()
  app.disable('x-powered-by')
  app.set('trust proxy', 1) // behind Nginx

  app.use('/api', formLimiter)
  app.use('/api', apiRouter)
  if (serveStatic) serveWebsite(app)

  app.use(errorHandler)
  return app
}
