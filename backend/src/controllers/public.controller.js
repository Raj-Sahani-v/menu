import MenuItem from '../models/MenuItem.js'
import Order from '../models/Order.js'
import { asyncHandler } from '../utils/asyncHandler.js'
import { ApiError } from '../utils/ApiError.js'
import { placeOrder as placeOrderService } from '../services/order.service.js'
import { qrToDataUrl } from '../services/qr.service.js'
import { SECURITY_MODE } from '../constants/index.js'

// Customer scans the QR -> menu page gets restaurant branding + menu
export const getMenu = asyncHandler(async (req, res) => {
  const { restaurant, table } = req
  if (!restaurant.isServing()) throw ApiError.forbidden('This menu is currently unavailable', 'INACTIVE')

  const items = await MenuItem.find({ restaurant: restaurant._id }).sort({ category: 1, sort: 1, name: 1 }).lean()

  res.json({
    restaurant: {
      name: restaurant.name,
      logoUrl: restaurant.logoUrl,
      brandColor: restaurant.brandColor,
      needsPin: restaurant.security === SECURITY_MODE.BALANCED,
      upiId: restaurant.upiId || '',
    },
    table: { number: table.number, occupied: table.occupied },
    menu: items.map((i) => ({
      id: i._id,
      category: i.category,
      name: i.name,
      description: i.description,
      price: i.price,
      veg: i.veg,
      available: i.available,
      imageUrl: i.imageUrl,
    })),
  })
})

export const placeOrder = asyncHandler(async (req, res) => {
  const order = await placeOrderService(req.restaurant, req.table, req.body)
  const response = {
    orderId: order._id,
    number: order.number,
    status: order.status,
    total: order.total,
    paymentMethod: order.paymentMethod,
    paymentStatus: order.paymentStatus,
    trackToken: order.trackToken, // customer keeps this to track the order
  }

  if (order.paymentMethod === 'upi') {
    const params = new URLSearchParams({
      pa: req.restaurant.upiId,
      pn: req.restaurant.name,
      am: order.total.toFixed(2),
      cu: 'INR',
      tn: `MenuQR order ${order.number}`,
    })
    response.paymentUri = `upi://pay?${params.toString()}`
    response.paymentQrDataUrl = await qrToDataUrl(response.paymentUri)
  }

  res.status(201).json(response)
})

export const trackOrder = asyncHandler(async (req, res) => {
  const order = await Order.findOne({ _id: req.params.id, trackToken: req.query.token })
  if (!order) throw ApiError.notFound('Order not found')

  res.json({
    number: order.number,
    status: order.status,
    total: order.total,
    items: order.items.map(({ name, qty, price }) => ({ name, qty, price })),
  })
})
