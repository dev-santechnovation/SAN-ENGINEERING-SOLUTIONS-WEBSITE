import { Router } from 'express'
import { getPublicContent, getMedia } from '../controllers/content.controller.ts'

import { listPosts, getPost } from '../controllers/posts.controller.ts'
import { listProjects } from '../controllers/projects.controller.ts'

export const contentRouter = Router()
contentRouter.get('/content', getPublicContent)
contentRouter.get('/media/:id', getMedia)
contentRouter.get('/projects', listProjects)
contentRouter.get('/posts', listPosts)
contentRouter.get('/posts/:slug', getPost)
