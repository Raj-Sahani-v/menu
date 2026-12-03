import jwt from 'jsonwebtoken'
import { env } from '../config/env.js'

export function signToken(user, expiresIn = env.jwtExpiresIn) {
  const payload = {
    id: String(user._id),
    role: user.role,
    rid: user.restaurant ? String(user.restaurant) : undefined, // restaurant id
  }
  return jwt.sign(payload, env.jwtSecret, { expiresIn })
}

export const verifyToken = (token) => jwt.verify(token, env.jwtSecret)
