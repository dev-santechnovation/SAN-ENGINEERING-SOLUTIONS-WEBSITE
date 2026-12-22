/** Throw from a controller or service to answer with a specific status; errorHandler turns it into JSON. */
export class HttpError extends Error {
  status: number
  extra: Record<string, unknown>

  constructor(status: number, message: string, extra: Record<string, unknown> = {}) {
    super(message)
    this.status = status
    this.extra = extra
  }
}
