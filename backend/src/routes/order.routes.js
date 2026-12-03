import { Router } from 'express'
import * as controller from '../controllers/order.controller.js'
import { authenticate, authorize } from '../middlewares/auth.middleware.js'
import { validate, validateObjectId } from '../middlewares/validate.middleware.js'
import { listOrdersQuerySchema, updateOrderStatusSchema } from '../validators/order.validator.js'
import { ROLES } from '../constants/index.js'

const router = Router()
router.use(authenticate, authorize(ROLES.OWNER))

router.get('/', validate(listOrdersQuerySchema, 'query'), controller.list)
router.patch('/:id/status', validateObjectId(), validate(updateOrderStatusSchema), controller.updateStatus)
router.patch('/:id/paid', validateObjectId(), controller.markPaid)

export default router
