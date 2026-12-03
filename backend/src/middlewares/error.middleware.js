import { ApiError } from '../utils/ApiError.js'

export const notFoundHandler = (req, res) => res.status(404).json({ error: 'Route not found' })

// Express recognises an error handler by its 4 arguments
export function errorHandler(err, req, res, next) {
  if (err instanceof ApiError) return res.status(err.statusCode).json({ error: err.message, code: err.code })
  if (err.code === 11000) return res.status(409).json({ error: 'Already exists' })
  if (err.name === 'CastError') return res.status(400).json({ error: 'Invalid id' })

  console.error(err)
  res.status(500).json({ error: 'Something went wrong' })
}
