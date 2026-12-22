import multer from 'multer'
import type { NextFunction, Request, Response } from 'express'
import { checkFile, type fileRules } from '../../src/lib/schemas.ts'

type Rule = (typeof fileRules)[keyof typeof fileRules]

/** Parses a multipart form (in memory) and answers upload problems with the same JSON shape as validation errors. */
export function formUpload(fileField?: string, rule?: Rule) {
  const upload = multer({
    storage: multer.memoryStorage(),
    limits: { fileSize: rule?.maxBytes ?? 1024, files: fileField ? 1 : 0, fields: 20, fieldSize: 20_000 },
    fileFilter: (_req, file, cb) => cb(null, !(rule ? checkFile(file.originalname, 0, rule) : 'No files accepted')),
  })
  const parse = fileField ? upload.single(fileField) : upload.none()
  const onError = (err: unknown, _req: Request, res: Response, next: NextFunction) => {
    if (err instanceof multer.MulterError) {
      const msg = err.code === 'LIMIT_FILE_SIZE' ? `File is too large. ${rule?.label ?? ''}` : 'The upload was not accepted'
      res.status(400).json({ ok: false, errors: { [fileField ?? 'file']: msg } })
      return
    }
    next(err)
  }
  return [parse, onError]
}
