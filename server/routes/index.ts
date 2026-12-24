import { Router } from 'express'
import { apiNotFound } from '../middleware/errorHandler.ts'
import { healthRouter } from './health.routes.ts'
import { openingsRouter } from './openings.routes.ts'
import { contentRouter } from './content.routes.ts'
import { formsRouter } from './forms.routes.ts'
import { adminRouter } from './admin.routes.ts'
import { integrationRouter } from './integration.routes.ts'

/** Everything under /api. */
export const apiRouter = Router()
apiRouter.use(healthRouter)
apiRouter.use(openingsRouter)
apiRouter.use(contentRouter)
apiRouter.use('/admin', adminRouter)
apiRouter.use('/integration', integrationRouter)
apiRouter.use(formsRouter)
apiRouter.use(apiNotFound)
