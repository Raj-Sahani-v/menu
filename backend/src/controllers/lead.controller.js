import Lead from '../models/Lead.js'
import { asyncHandler } from '../utils/asyncHandler.js'

// Landing page "Free setup request" form
export const createLead = asyncHandler(async (req, res) => {
  await Lead.create(req.body)
  res.status(201).json({ ok: true })
})
