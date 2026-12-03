import User from '../models/User.js'
import Restaurant from '../models/Restaurant.js'
import { asyncHandler } from '../utils/asyncHandler.js'
import { signToken } from '../utils/token.js'
import { ApiError } from '../utils/ApiError.js'
import { loginUser, registerOwner } from '../services/auth.service.js'

const authResponse = (user, restaurant) => ({
  token: signToken(user),
  user: { id: user._id, name: user.name, role: user.role },
  restaurant,
})

export const register = asyncHandler(async (req, res) => {
  const { user, restaurant } = await registerOwner(req.body)
  res.status(201).json(authResponse(user, restaurant))
})

export const login = asyncHandler(async (req, res) => {
  const { user, restaurant } = await loginUser(req.body)
  res.json(authResponse(user, restaurant))
})

export const me = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user.id)
  if (!user) throw ApiError.unauthorized()
  const restaurant = user.restaurant ? await Restaurant.findById(user.restaurant) : null
  res.json({ user, restaurant })
})
