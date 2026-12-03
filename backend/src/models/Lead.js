import mongoose from 'mongoose'
import { LEAD_STATUS } from '../constants/index.js'

const leadSchema = new mongoose.Schema(
  {
    restaurantName: { type: String, required: true, trim: true },
    ownerName: { type: String, required: true, trim: true },
    phone: { type: String, required: true },
    area: String,
    status: { type: String, enum: LEAD_STATUS, default: 'new' },
    agent: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    notes: String,
  },
  { timestamps: true }
)

export default mongoose.model('Lead', leadSchema)
