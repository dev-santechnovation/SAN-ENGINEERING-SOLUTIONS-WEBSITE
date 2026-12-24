import { Router } from 'express'
import { getPublicContent, getMedia } from '../controllers/content.controller.ts'

import { listPosts, getPost } from '../controllers/posts.controller.ts'

export const contentRouter = Router()
contentRouter.get('/content', getPublicContent)
contentRouter.get('/media/:id', getMedia)
contentRouter.get('/posts', listPosts)
contentRouter.get('/posts/:slug', getPost)
