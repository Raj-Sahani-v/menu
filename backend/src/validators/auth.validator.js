import { z } from 'zod'

const phone = z.string().regex(/^\d{10}$/, 'Phone must be 10 digits')
const optionalEmail = z
  .union([z.string().trim().toLowerCase().email(), z.literal('')])
  .optional()
  .transform((value) => value || undefined)

export const registerSchema = z.object({
  restaurantName: z.string().trim().min(2).max(80),
  ownerName: z.string().trim().min(2).max(60),
  phone,
  email: optionalEmail,
  city: z.string().trim().max(40).optional(),
  password: z.string().min(8).max(100),
})

export const loginSchema = z.object({
  identifier: z.string().trim().min(3), // phone or email
  password: z.string().min(1),
})
