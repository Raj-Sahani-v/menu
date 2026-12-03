import Restaurant from '../models/Restaurant.js'
import MenuItem from '../models/MenuItem.js'
import { asyncHandler } from '../utils/asyncHandler.js'
import { getTodayStats } from '../services/order.service.js'

export const getMine = asyncHandler(async (req, res) => {
  res.json(await Restaurant.findById(req.restaurantId))
})

export const updateMine = asyncHandler(async (req, res) => {
  res.json(await Restaurant.findByIdAndUpdate(req.restaurantId, req.body, { new: true }))
})

export const getStats = asyncHandler(async (req, res) => {
  const [orderStats, menuItems] = await Promise.all([
    getTodayStats(req.restaurantId),
    MenuItem.countDocuments({ restaurant: req.restaurantId }),
  ])
  res.json({ ...orderStats, menuItems })
})
