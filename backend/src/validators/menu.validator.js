import { z } from 'zod'

const menuItem = z.object({
  category: z.string().trim().min(1).max(40),
  name: z.string().trim().min(1).max(80),
  description: z.string().trim().max(200).optional(),
  price: z.number().min(0).max(100000),
  veg: z.boolean().default(true),
  available: z.boolean().default(true),
  imageUrl: z.string().url().or(z.literal('')).optional(),
  sort: z.number().int().default(0),
})

export const createMenuItemSchema = menuItem
export const updateMenuItemSchema = menuItem.partial()
export const bulkMenuSchema = z.object({ items: z.array(menuItem).min(1).max(300) })
export const availabilitySchema = z.object({ available: z.boolean() })
