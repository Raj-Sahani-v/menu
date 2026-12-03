import { Router } from 'express'
import * as controller from '../controllers/public.controller.js'
import { loadTableContext } from '../middlewares/tableContext.middleware.js'
import { validate, validateObjectId } from '../middlewares/validate.middleware.js'
import { orderLimiter } from '../middlewares/rateLimit.middleware.js'
import { createOrderSchema, trackOrderQuerySchema } from '../validators/order.validator.js'

const router = Router()

// Customer pages (no login). :slug and :code come from the QR link.
router.get('/r/:slug/t/:code', loadTableContext, controller.getMenu)
router.post('/r/:slug/t/:code/orders', orderLimiter, validate(createOrderSchema), loadTableContext, controller.placeOrder)
router.get('/orders/:id', validateObjectId(), validate(trackOrderQuerySchema, 'query'), controller.trackOrder)

export default router
