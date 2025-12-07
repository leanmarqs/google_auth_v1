import dotenv from 'dotenv'
dotenv.config()

export const JWT_SECRET = String(process.env.JWT_SECRET ?? 'default_secret')
export const JWT_EXPIRES_IN = String(process.env.JWT_EXPIRES_IN ?? '1h')

export const SERVER_PORT = Number(process.env.SERVER_PORT ?? 3000)

export const ALLOWED_ORIGINS = process.env.ALLOWED_ORIGINS
  ? process.env.ALLOWED_ORIGINS.split(',').map((o) => o.trim())
  : []
