import { Server } from 'socket.io'
import { env } from '../config/env.js'
import Order from '../models/Order.js'
import { verifyToken } from '../utils/token.js'
import { isObjectId } from '../utils/generators.js'
import { ROLES, SOCKET_EVENTS } from '../constants/index.js'

let io

export function initSocket(httpServer) {
  io = new Server(httpServer, { cors: { origin: env.clientUrl } })

  // Owner connects with:   io(URL, { auth: { token } })
  // Customer connects without a token and can only track their own order
  io.use((socket, next) => {
    const token = socket.handshake.auth?.token
    if (!token) return next()
    try {
      socket.user = verifyToken(token)
      next()
    } catch {
      next(new Error('unauthorized'))
    }
  })

  io.on('connection', (socket) => {
    if (socket.user?.role === ROLES.OWNER && socket.user.rid) {
      socket.join(`restaurant:${socket.user.rid}`)
    }

    socket.on('track', async ({ orderId, token } = {}) => {
      if (!isObjectId(orderId)) return
      const order = await Order.findOne({ _id: orderId, trackToken: String(token || '') }).select('status')
      if (!order) return

      socket.join(`order:${orderId}`)
      socket.emit(SOCKET_EVENTS.ORDER_STATUS, { status: order.status })
    })
  })
}

export const emitToRestaurant = (restaurantId, event, payload) =>
  io?.to(`restaurant:${restaurantId}`).emit(event, payload)

export const emitToOrder = (orderId, event, payload) =>
  io?.to(`order:${orderId}`).emit(event, payload)
