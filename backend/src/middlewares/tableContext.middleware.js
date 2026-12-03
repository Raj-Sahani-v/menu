import Restaurant from '../models/Restaurant.js'
import Table from '../models/Table.js'
import { ApiError } from '../utils/ApiError.js'
import { asyncHandler } from '../utils/asyncHandler.js'

// For customer routes /r/:slug/t/:code. Loads req.restaurant and req.table from the QR link.
export const loadTableContext = asyncHandler(async (req, res, next) => {
  const restaurant = await Restaurant.findOne({ slug: req.params.slug })
  const table = restaurant && (await Table.findOne({ restaurant: restaurant._id, code: req.params.code }))
  if (!table) throw ApiError.notFound('This QR code is not valid')

  req.restaurant = restaurant
  req.table = table
  next()
})
