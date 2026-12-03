import { Router } from 'express'
import authRoutes from './auth.routes.js'
import leadRoutes from './lead.routes.js'
import publicRoutes from './public.routes.js'
import restaurantRoutes from './restaurant.routes.js'
import menuRoutes from './menu.routes.js'
import tableRoutes from './table.routes.js'
import orderRoutes from './order.routes.js'
import adminRoutes from './admin.routes.js'
import { authLimiter, leadLimiter, publicLimiter } from '../middlewares/rateLimit.middleware.js'

const router = Router()

router.get('/health', (req, res) => res.json({ ok: true }))

router.use('/auth', authLimiter, authRoutes)
router.use('/leads', leadLimiter, leadRoutes)
router.use('/public', publicLimiter, publicRoutes)

// Restaurant owner (login required)
router.use('/restaurant', restaurantRoutes)
router.use('/menu', menuRoutes)
router.use('/tables', tableRoutes)
router.use('/orders', orderRoutes)

// Super admin
router.use('/admin', adminRoutes)

export default router
