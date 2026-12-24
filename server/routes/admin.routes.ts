import express, { Router } from 'express'
import { adminLimiter } from '../middleware/rateLimiters.ts'
import { requireAdmin } from '../middleware/requireAdmin.ts'
import { requireDb } from '../middleware/requireDb.ts'
import { validate } from '../middleware/validate.ts'
import { loginBody, openingBody, openingPatch, submissionPatch, replyBody, passwordBody, postBody, postPatch, postOrder, projectBody, projectPatch } from '../validators/admin.validators.ts'
import * as auth from '../controllers/admin/auth.controller.ts'
import * as overview from '../controllers/admin/overview.controller.ts'
import * as submissions from '../controllers/admin/submissions.controller.ts'
import * as openings from '../controllers/admin/openings.controller.ts'
import * as posts from '../controllers/admin/posts.controller.ts'
import * as projects from '../controllers/admin/projects.controller.ts'
import * as content from '../controllers/admin/content.controller.ts'

export const adminRouter = Router()
adminRouter.use(adminLimiter)

// Public to the admin page: sign in.
adminRouter.post('/login', express.json({ limit: '2kb' }), validate(loginBody), auth.login)

// Image upload needs a larger body limit than the rest, so it is registered before the shared JSON parser.
adminRouter.post('/media', requireAdmin, requireDb, express.json({ limit: '4mb' }), content.uploadImage)

// Everything below needs a valid admin session and the database.
adminRouter.use(requireAdmin, requireDb, express.json({ limit: '100kb' }))

adminRouter.get('/summary', overview.summary)
adminRouter.get('/feed-openings', overview.feedOpenings)
adminRouter.get('/activity', overview.activity)
adminRouter.get('/backup', overview.backup)

adminRouter.get('/submissions', submissions.list)
adminRouter.get('/submissions-export', submissions.exportCsv)
adminRouter.get('/submissions/:id/file', submissions.download)
adminRouter.patch('/submissions/:id', validate(submissionPatch), submissions.update)
adminRouter.post('/submissions/:id/reply', validate(replyBody), submissions.reply)
adminRouter.delete('/submissions/:id', submissions.remove)

adminRouter.get('/openings', openings.list)
adminRouter.post('/openings', validate(openingBody), openings.create)
adminRouter.put('/openings/:id', validate(openingPatch), openings.update)
adminRouter.delete('/openings/:id', openings.remove)

adminRouter.get('/posts', posts.list)
adminRouter.post('/posts', validate(postBody), posts.create)
adminRouter.put('/posts/:id', validate(postPatch), posts.update)
adminRouter.delete('/posts/:id', posts.remove)
adminRouter.put('/posts-order', validate(postOrder), posts.reorder)

adminRouter.get('/projects', projects.list)
adminRouter.post('/projects', validate(projectBody), projects.create)
adminRouter.put('/projects/:id', validate(projectPatch), projects.update)
adminRouter.delete('/projects/:id', projects.remove)
adminRouter.put('/projects-order', validate(postOrder), projects.reorder)

adminRouter.get('/content', content.getAll)
adminRouter.put('/content/:key', content.put)
adminRouter.delete('/content/:key', content.reset)

adminRouter.post('/change-password', validate(passwordBody), auth.changePassword)
