import { asyncHandler } from '../utils/asyncHandler.js'
import * as orderService from '../services/order.service.js'

export const list = asyncHandler(async (req, res) => {
  res.json(await orderService.listOrders(req.restaurantId, req.query))
})

export const updateStatus = asyncHandler(async (req, res) => {
  res.json(await orderService.changeOrderStatus(req.restaurantId, req.params.id, req.body.status))
})

export const markPaid = asyncHandler(async (req, res) => {
  res.json(await orderService.markOrderPaid(req.restaurantId, req.params.id))
})
