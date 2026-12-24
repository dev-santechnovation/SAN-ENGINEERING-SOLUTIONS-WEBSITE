// One place that reads process.env. Getters keep it lazy, so tests can set variables before the first request.
const num = (v: string | undefined, d: number) => (Number.isFinite(Number(v)) && v !== undefined && v !== '' ? Number(v) : d)

export const env = {
  get nodeEnv() { return process.env.NODE_ENV ?? 'development' },
  get isProduction() { return process.env.NODE_ENV === 'production' },
  get port() { return num(process.env.PORT, 3001) },
  get host() { return process.env.HOST ?? '127.0.0.1' },
  get mongoUri() { return process.env.MONGODB_URI },

  get integrationKey() { return process.env.INTEGRATION_API_KEY ?? '' },

  smtp: {
    get host() { return process.env.SMTP_HOST },
    get port() { return num(process.env.SMTP_PORT, 587) },
    get user() { return process.env.SMTP_USER },
    get pass() { return process.env.SMTP_PASS },
    get mailTo() { return process.env.MAIL_TO },
  },

  admin: {
    get token() { return process.env.ADMIN_TOKEN ?? '' },
    get user() { return process.env.ADMIN_USER ?? '' },
    get passHash() { return process.env.ADMIN_PASS_HASH ?? '' },
    get jwtSecret() { return process.env.ADMIN_JWT_SECRET || process.env.ADMIN_TOKEN || '' },
    get sessionMinutes() { return Math.min(Math.max(num(process.env.ADMIN_SESSION_MINUTES, 60), 5), 24 * 60) },
    get enabled() { return this.token.length >= 16 },
  },

  career: {
    get site() { return process.env.CAREER_SITE ?? 'https://www.careerconnectai.com' },
    get api() { return process.env.CAREER_API ?? 'https://api.careerconnectai.com' },
    get enabled() { return process.env.CAREER_FEED !== 'off' },
    ttlMs: 15 * 60 * 1000,
  },

  ats: {
    get url() { return process.env.ATS_API_URL },
    get key() { return process.env.ATS_API_KEY },
    get authHeader() { return process.env.ATS_AUTH_HEADER ?? 'Authorization' },
    get authScheme() { return process.env.ATS_AUTH_SCHEME ?? 'Bearer' },
    get jobsPath() { return process.env.ATS_JOBS_PATH },
    get refreshUrl() { return process.env.ATS_REFRESH_URL },
    get refreshToken() { return process.env.ATS_REFRESH_TOKEN },
    get refreshMethod() { return process.env.ATS_REFRESH_METHOD ?? 'POST' },
    get accessPath() { return process.env.ATS_ACCESS_PATH },
    get configured() { return Boolean(this.url && (this.key || this.refreshUrl)) },
  },
}
