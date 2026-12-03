import { ApiError } from '../utils/ApiError.js'
import { verifyToken } from '../utils/token.js'

// Reads "Authorization: Bearer <token>" and sets req.user and req.restaurantId
export function authenticate(req, res, next) {
  const header = req.headers.authorization || ''
  const token = header.startsWith('Bearer ') ? header.slice(7) : null
  if (!token) return next(ApiError.unauthorized())

  try {
    req.user = verifyToken(token)
    req.restaurantId = req.user.rid
    next()
  } catch {
    next(ApiError.unauthorized('Session expired. Please log in again'))
  }
}

export const authorize = (...roles) => (req, res, next) =>
  roles.includes(req.user.role) ? next() : next(ApiError.forbidden())
