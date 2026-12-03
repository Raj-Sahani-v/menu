import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import { env } from './config/env.js'
import routes from './routes/index.js'
import { errorHandler, notFoundHandler } from './middlewares/error.middleware.js'

const app = express()

app.set('trust proxy', 1) // correct client IP behind nginx / Render / Railway
app.use(helmet({ crossOriginResourcePolicy: { policy: 'cross-origin' } }))
app.use(cors({ origin: env.clientUrl }))
app.use(express.json({ limit: '100kb' }))

app.use('/api', routes)
app.use(notFoundHandler)
app.use(errorHandler)

export default app
