import { Router } from 'express'
import * as controller from '../controllers/restaurant.controller.js'
import { authenticate, authorize } from '../middlewares/auth.middleware.js'
import { validate } from '../middlewares/validate.middleware.js'
import { updateRestaurantSchema } from '../validators/restaurant.validator.js'
import { ROLES } from '../constants/index.js'

const router = Router()
router.use(authenticate, authorize(ROLES.OWNER))

router.get('/', controller.getMine)
router.put('/', validate(updateRestaurantSchema), controller.updateMine)
router.get('/stats', controller.getStats)

export default router
