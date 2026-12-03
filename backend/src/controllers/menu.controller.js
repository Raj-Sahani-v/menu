import MenuItem from '../models/MenuItem.js'
import { asyncHandler } from '../utils/asyncHandler.js'
import { ApiError } from '../utils/ApiError.js'

// Every query includes restaurant: req.restaurantId so one owner can never touch another's menu
const own = (req) => ({ _id: req.params.id, restaurant: req.restaurantId })

export const list = asyncHandler(async (req, res) => {
  res.json(await MenuItem.find({ restaurant: req.restaurantId }).sort({ category: 1, sort: 1, name: 1 }))
})

export const create = asyncHandler(async (req, res) => {
  res.status(201).json(await MenuItem.create({ ...req.body, restaurant: req.restaurantId }))
})

// Frontend parses a CSV/Excel file and sends the rows as an array
export const bulkCreate = asyncHandler(async (req, res) => {
  const docs = req.body.items.map((item) => ({ ...item, restaurant: req.restaurantId }))
  const created = await MenuItem.insertMany(docs)
  res.status(201).json({ created: created.length })
})

export const update = asyncHandler(async (req, res) => {
  const item = await MenuItem.findOneAndUpdate(own(req), req.body, { new: true })
  if (!item) throw ApiError.notFound('Item not found')
  res.json(item)
})

// One-tap "out of stock" toggle
export const setAvailability = asyncHandler(async (req, res) => {
  const item = await MenuItem.findOneAndUpdate(own(req), { available: req.body.available }, { new: true })
  if (!item) throw ApiError.notFound('Item not found')
  res.json(item)
})

export const remove = asyncHandler(async (req, res) => {
  const item = await MenuItem.findOneAndDelete(own(req))
  if (!item) throw ApiError.notFound('Item not found')
  res.json({ ok: true })
})
