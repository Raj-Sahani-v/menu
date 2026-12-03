import mongoose from 'mongoose'
import Order from '../models/Order.js'
import MenuItem from '../models/MenuItem.js'
import Restaurant from '../models/Restaurant.js'
import { ApiError } from '../utils/ApiError.js'
import { generateTrackToken } from '../utils/generators.js'
import { emitToRestaurant, emitToOrder } from '../sockets/index.js'
import { ORDER_STATUS, ORDER_TRANSITIONS, SECURITY_MODE, SOCKET_EVENTS, TABLE_RULES } from '../constants/index.js'

/**
 * Decides whether this customer may order from this table.
 * Returns the status the new order should start with.
 */
async function checkTableAccess(restaurant, table, pin) {
  if (restaurant.security !== SECURITY_MODE.BALANCED) return ORDER_STATUS.PENDING

  if (table.isLocked()) {
    throw ApiError.tooMany('Too many wrong PIN attempts. Please ask the staff.', 'TABLE_LOCKED')
  }
  if (!table.occupied) {
    throw ApiError.forbidden('This table is not active. Please ask the staff to open it.', 'TABLE_NOT_ACTIVE')
  }
  if (!table.hasValidPin(pin)) {
    table.registerFailedPin()
    await table.save()
    throw ApiError.forbidden('Wrong PIN', 'BAD_PIN')
  }
  if (table.failedPins > 0) {
    table.failedPins = 0
    await table.save()
  }
  return ORDER_STATUS.NEW
}

async function assertTableNotSpamming(table) {
  const oneHourAgo = new Date(Date.now() - 60 * 60 * 1000)
  const recent = await Order.countDocuments({ table: table._id, createdAt: { $gte: oneHourAgo } })
  if (recent >= TABLE_RULES.MAX_ORDERS_PER_HOUR) {
    throw ApiError.tooMany('Order limit reached for this table. Please ask the staff.')
  }
}

// Prices always come from the database, never from the customer's request
async function buildOrderLines(restaurantId, requestedItems) {
  const ids = [...new Set(requestedItems.map((i) => i.itemId))]
  const menuItems = await MenuItem.find({ _id: { $in: ids }, restaurant: restaurantId, available: true })
  const byId = new Map(menuItems.map((m) => [String(m._id), m]))

  return requestedItems.map(({ itemId, qty, note }) => {
    const menuItem = byId.get(itemId)
    if (!menuItem) throw ApiError.badRequest('An item is unavailable or no longer exists')
    return { item: menuItem._id, name: menuItem.name, price: menuItem.price, qty, note }
  })
}

async function nextOrderNumber(restaurantId) {
  const updated = await Restaurant.findByIdAndUpdate(restaurantId, { $inc: { orderCounter: 1 } }, { new: true })
  return updated.orderCounter
}

export async function placeOrder(restaurant, table, input) {
  if (!restaurant.isServing()) throw ApiError.forbidden('This restaurant is not accepting orders right now')
  if (input.paymentMethod === 'upi' && !restaurant.upiId) {
    throw ApiError.badRequest('UPI payments are not configured for this restaurant')
  }

  const status = await checkTableAccess(restaurant, table, input.pin)
  await assertTableNotSpamming(table)

  const items = await buildOrderLines(restaurant._id, input.items)
  const total = items.reduce((sum, line) => sum + line.price * line.qty, 0)

  const order = await Order.create({
    restaurant: restaurant._id,
    number: await nextOrderNumber(restaurant._id),
    table: table._id,
    tableNumber: table.number,
    items,
    total,
    status,
    paymentMethod: input.paymentMethod || 'counter',
    note: input.note,
    customerName: input.customerName,
    customerPhone: input.customerPhone,
    trackToken: generateTrackToken(),
  })

  emitToRestaurant(restaurant._id, SOCKET_EVENTS.ORDER_NEW, order.toJSON())
  return order
}

export async function listOrders(restaurantId, { status, today }) {
  const query = { restaurant: restaurantId }
  if (status) query.status = { $in: status.split(',') }
  if (today) {
    const startOfDay = new Date()
    startOfDay.setHours(0, 0, 0, 0)
    query.createdAt = { $gte: startOfDay }
  }
  return Order.find(query).sort({ createdAt: -1 }).limit(200)
}

export async function changeOrderStatus(restaurantId, orderId, newStatus) {
  const order = await Order.findOne({ _id: orderId, restaurant: restaurantId })
  if (!order) throw ApiError.notFound('Order not found')

  if (!ORDER_TRANSITIONS[order.status].includes(newStatus)) {
    throw ApiError.badRequest(`Cannot move an order from "${order.status}" to "${newStatus}"`)
  }
  order.status = newStatus
  await order.save()

  emitToRestaurant(restaurantId, SOCKET_EVENTS.ORDER_UPDATED, order.toJSON())
  emitToOrder(order._id, SOCKET_EVENTS.ORDER_STATUS, { status: order.status })
  return order
}

export async function markOrderPaid(restaurantId, orderId) {
  const order = await Order.findOneAndUpdate(
    { _id: orderId, restaurant: restaurantId },
    { paymentStatus: 'paid' },
    { new: true }
  )
  if (!order) throw ApiError.notFound('Order not found')
  emitToRestaurant(restaurantId, SOCKET_EVENTS.ORDER_UPDATED, order.toJSON())
  return order
}

export async function getTodayStats(restaurantId) {
  const startOfDay = new Date()
  startOfDay.setHours(0, 0, 0, 0)

  const [result] = await Order.aggregate([
    {
      $match: {
        restaurant: new mongoose.Types.ObjectId(restaurantId), // aggregate() does not auto-cast ids
        createdAt: { $gte: startOfDay },
        status: { $ne: ORDER_STATUS.CANCELLED },
      },
    },
    { $group: { _id: null, orders: { $sum: 1 }, sales: { $sum: '$total' } } },
  ])
  return { ordersToday: result?.orders || 0, salesToday: result?.sales || 0 }
}
