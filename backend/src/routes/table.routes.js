import { Router } from 'express'
import * as controller from '../controllers/table.controller.js'
import { authenticate, authorize } from '../middlewares/auth.middleware.js'
import { validate, validateObjectId } from '../middlewares/validate.middleware.js'
import { createTablesSchema, qrQuerySchema } from '../validators/table.validator.js'
import { ROLES } from '../constants/index.js'

const router = Router()
router.use(authenticate, authorize(ROLES.OWNER))

router.get('/', controller.list)
router.post('/', validate(createTablesSchema), controller.create)
router.delete('/:id', validateObjectId(), controller.remove)
router.post('/:id/occupy', validateObjectId(), controller.occupy)
router.post('/:id/free', validateObjectId(), controller.free)
router.get('/:id/qr', validateObjectId(), validate(qrQuerySchema, 'query'), controller.qr)

export default router
