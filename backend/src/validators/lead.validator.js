import { z } from 'zod'
import { LEAD_STATUS } from '../constants/index.js'
import { isObjectId } from '../utils/generators.js'

export const createLeadSchema = z.object({
  restaurantName: z.string().trim().min(2).max(80),
  ownerName: z.string().trim().min(2).max(60),
  phone: z.string().regex(/^\d{10}$/, 'Phone must be 10 digits'),
  area: z.string().trim().max(60).optional(),
})

export const updateLeadSchema = z
  .object({
    status: z.enum(LEAD_STATUS),
    notes: z.string().max(500),
    agent: z.string().refine(isObjectId, 'Invalid agent id'),
  })
  .partial()
