import { z } from 'zod'
import { isObjectId } from '../utils/generators.js'

// Customer placing an order
export const createOrderSchema = z.object({
  items: z
    .array(
      z.object({
        itemId: z.string().refine(isObjectId, 'Invalid item id'),
        qty: z.number().int().min(1).max(20),
        note: z.string().trim().max(100).optional(),
      })
    )
    .min(1)
    .max(30),
  pin: z.string().regex(/^\d{4}$/, 'PIN must be 4 digits').optional(),
  paymentMethod: z.enum(['counter', 'upi']).default('counter'),
  customerName: z.string().trim().max(60).optional(),
  customerPhone: z.string().regex(/^\d{10}$/).optional(),
  note: z.string().trim().max(200).optional(),
})

export const trackOrderQuerySchema = z.object({ token: z.string().min(1) })

// Owner side
export const listOrdersQuerySchema = z.object({
  status: z.string().optional(), // comma separated, e.g. new,preparing
  today: z.string().optional(),
})

export const updateOrderStatusSchema = z.object({
  status: z.enum(['new', 'preparing', 'ready', 'completed', 'cancelled']),
})
