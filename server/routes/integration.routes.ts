import express, { Router } from 'express'
import { requireApiKey } from '../middleware/requireApiKey.ts'
import { requireDb } from '../middleware/requireDb.ts'
import { validate } from '../middleware/validate.ts'
import { adminLimiter } from '../middleware/rateLimiters.ts'
import { integrationJobBody } from '../validators/admin.validators.ts'
import * as integration from '../controllers/integration.controller.ts'

/** For other company systems (ATS, Career Connect AI). Needs the X-API-Key header. See INTEGRATION.md. */
export const integrationRouter = Router()
integrationRouter.use(adminLimiter, requireApiKey, requireDb)

integrationRouter.get('/applications', integration.applications)
integrationRouter.get('/applications/:id/resume', integration.resume)
integrationRouter.post('/jobs', express.json({ limit: '50kb' }), validate(integrationJobBody), integration.saveJob)
integrationRouter.delete('/jobs/:externalId', integration.removeJob)
