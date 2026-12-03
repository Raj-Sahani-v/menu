import { z } from 'zod'

export const createTablesSchema = z.object({ count: z.number().int().min(1).max(50) })

export const qrQuerySchema = z.object({
  format: z.enum(['png', 'svg', 'json']).default('png'),
  download: z.string().optional(),
})
