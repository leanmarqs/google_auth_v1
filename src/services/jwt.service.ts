import jwt, { type JwtPayload, type SignOptions } from 'jsonwebtoken'

import { JWT_SECRET, JWT_EXPIRES_IN } from '../config/dotenv.js'

export function generateToken(payload: JwtPayload): string {
  return jwt.sign(
    payload,
    JWT_SECRET as string,
    {
      expiresIn: JWT_EXPIRES_IN,
    } as SignOptions,
  )
}

export function verifyToken(token: string): JwtPayload {
  return jwt.verify(token, JWT_SECRET as string) as JwtPayload
}
