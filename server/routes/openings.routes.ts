import { Router } from 'express'
import { listPublicOpenings } from '../controllers/openings.controller.ts'

export const openingsRouter = Router()
openingsRouter.get('/openings', listPublicOpenings)
