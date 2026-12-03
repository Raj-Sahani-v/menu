import Restaurant from '../models/Restaurant.js'
import User from '../models/User.js'
import Lead from '../models/Lead.js'
import Order from '../models/Order.js'
import { asyncHandler } from '../utils/asyncHandler.js'
import { ApiError } from '../utils/ApiError.js'
import { signToken } from '../utils/token.js'
import { RESTAURANT_STATUS } from '../constants/index.js'

export const getStats = asyncHandler(async (req, res) => {
  const [restaurants, trial, active, newLeads, orders] = await Promise.all([
    Restaurant.countDocuments(),
    Restaurant.countDocuments({ status: RESTAURANT_STATUS.TRIAL }),
    Restaurant.countDocuments({ status: RESTAURANT_STATUS.ACTIVE }),
    Lead.countDocuments({ status: 'new' }),
    Order.countDocuments(),
  ])
  res.json({ restaurants, trial, active, newLeads, orders })
})

export const listRestaurants = asyncHandler(async (req, res) => {
  res.json(await Restaurant.find().sort({ createdAt: -1 }).populate('owner', 'name phone email'))
})

// Mark a restaurant active after payment (set paidUntil) or suspend it
export const updateRestaurant = asyncHandler(async (req, res) => {
  const restaurant = await Restaurant.findByIdAndUpdate(req.params.id, req.body, { new: true })
  if (!restaurant) throw ApiError.notFound('Restaurant not found')
  res.json(restaurant)
})

// Lets an admin log in as the owner for 2 hours, e.g. during the setup visit
export const impersonate = asyncHandler(async (req, res) => {
  const restaurant = await Restaurant.findById(req.params.id)
  const owner = restaurant && (await User.findById(restaurant.owner))
  if (!owner) throw ApiError.notFound('Owner not found')
  res.json({ token: signToken(owner, '2h'), restaurant })
})

export const listLeads = asyncHandler(async (req, res) => {
  res.json(await Lead.find().sort({ createdAt: -1 }).limit(300))
})

export const updateLead = asyncHandler(async (req, res) => {
  const lead = await Lead.findByIdAndUpdate(req.params.id, req.body, { new: true })
  if (!lead) throw ApiError.notFound('Lead not found')
  res.json(lead)
})
