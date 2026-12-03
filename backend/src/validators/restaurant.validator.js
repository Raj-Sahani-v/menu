import { z } from 'zod'
import { PLANS, RESTAURANT_STATUS, SECURITY_MODE } from '../constants/index.js'

// Owner editing own restaurant
export const updateRestaurantSchema = z
  .object({
    name: z.string().trim().min(2).max(80),
    logoUrl: z.string().url().or(z.literal('')),
    brandColor: z.string().regex(/^#[0-9a-fA-F]{6}$/, 'Use a hex color like #f0b323'),
    upiId: z
      .string()
      .trim()
      .max(60)
      .refine((value) => !value || /^[A-Za-z0-9._-]+@[A-Za-z0-9.-]+$/.test(value), 'Enter a valid UPI ID'),
    security: z.enum(Object.values(SECURITY_MODE)),
  })
  .partial()

// Admin changing subscription
export const adminUpdateRestaurantSchema = z
  .object({
    status: z.enum(Object.values(RESTAURANT_STATUS)),
    plan: z.enum(PLANS),
    paidUntil: z.coerce.date(),
    trialEndsAt: z.coerce.date(),
  })
  .partial()
