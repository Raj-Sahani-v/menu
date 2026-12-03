import rateLimit from 'express-rate-limit'

const createLimiter = (windowMinutes, max, message = 'Too many requests. Please try again later.') =>
  rateLimit({
    windowMs: windowMinutes * 60 * 1000,
    max,
    standardHeaders: true,
    legacyHeaders: false,
    message: { error: message },
  })

export const authLimiter = createLimiter(15, 30)
export const leadLimiter = createLimiter(60, 10)
export const publicLimiter = createLimiter(15, 300)
export const orderLimiter = createLimiter(10, 20, 'Too many orders from this device. Please wait a few minutes.')
