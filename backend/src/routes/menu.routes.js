import { Router } from 'express'
import * as controller from '../controllers/menu.controller.js'
import { authenticate, authorize } from '../middlewares/auth.middleware.js'
import { validate, validateObjectId } from '../middlewares/validate.middleware.js'
import { availabilitySchema, bulkMenuSchema, createMenuItemSchema, updateMenuItemSchema } from '../validators/menu.validator.js'
import { ROLES } from '../constants/index.js'

const router = Router()
router.use(authenticate, authorize(ROLES.OWNER))

router.get('/', controller.list)
router.post('/', validate(createMenuItemSchema), controller.create)
router.post('/bulk', validate(bulkMenuSchema), controller.bulkCreate)
router.put('/:id', validateObjectId(), validate(updateMenuItemSchema), controller.update)
router.patch('/:id/availability', validateObjectId(), validate(availabilitySchema), controller.setAvailability)
router.delete('/:id', validateObjectId(), controller.remove)

export default router
