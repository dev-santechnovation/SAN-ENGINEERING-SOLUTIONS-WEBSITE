import { Router } from 'express'
import { getPublicContent, getMedia } from '../controllers/content.controller.ts'

export const contentRouter = Router()
contentRouter.get('/content', getPublicContent)
contentRouter.get('/media/:id', getMedia)
