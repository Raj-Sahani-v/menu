import { Router } from 'express'
import * as controller from '../controllers/admin.controller.js'
import { authenticate, authorize } from '../middlewares/auth.middleware.js'
import { validate, validateObjectId } from '../middlewares/validate.middleware.js'
import { adminUpdateRestaurantSchema } from '../validators/restaurant.validator.js'
import { updateLeadSchema } from '../validators/lead.validator.js'
import { ROLES } from '../constants/index.js'

const router = Router()
router.use(authenticate, authorize(ROLES.ADMIN))

router.get('/stats', controller.getStats)
router.get('/restaurants', controller.listRestaurants)
router.patch('/restaurants/:id', validateObjectId(), validate(adminUpdateRestaurantSchema), controller.updateRestaurant)
router.post('/restaurants/:id/impersonate', validateObjectId(), controller.impersonate)
router.get('/leads', controller.listLeads)
router.patch('/leads/:id', validateObjectId(), validate(updateLeadSchema), controller.updateLead)

export default router
