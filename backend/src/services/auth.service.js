import bcrypt from 'bcryptjs'
import User from '../models/User.js'
import Restaurant from '../models/Restaurant.js'
import { ApiError } from '../utils/ApiError.js'
import { RESTAURANT_STATUS, ROLES, TRIAL_DAYS } from '../constants/index.js'
import { generateUniqueSlug } from './restaurant.service.js'

export async function registerOwner({ restaurantName, ownerName, phone, email, city, password }) {
  const duplicateQuery = email ? { $or: [{ phone }, { email }] } : { phone }
  if (await User.exists(duplicateQuery)) {
    throw ApiError.conflict('An account with this phone or email already exists')
  }

  const restaurant = await Restaurant.create({
    name: restaurantName,
    slug: await generateUniqueSlug(restaurantName),
    city,
    status: RESTAURANT_STATUS.TRIAL,
    trialEndsAt: new Date(Date.now() + TRIAL_DAYS * 24 * 60 * 60 * 1000),
  })

  try {
    const user = await User.create({
      name: ownerName,
      phone,
      email,
      passwordHash: await bcrypt.hash(password, 10),
      role: ROLES.OWNER,
      restaurant: restaurant._id,
    })
    restaurant.owner = user._id
    await restaurant.save()
    return { user, restaurant }
  } catch (err) {
    await Restaurant.findByIdAndDelete(restaurant._id) // do not leave a restaurant without an owner
    throw err
  }
}

export async function loginUser({ identifier, password }) {
  const user = await User.findOne({
    $or: [{ phone: identifier }, { email: identifier.toLowerCase() }],
  }).select('+passwordHash')

  if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
    throw ApiError.unauthorized('Wrong phone/email or password')
  }
  const restaurant = user.restaurant ? await Restaurant.findById(user.restaurant) : null
  return { user, restaurant }
}
