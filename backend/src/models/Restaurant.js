import mongoose from 'mongoose'
import { PLANS, RESTAURANT_STATUS, SECURITY_MODE } from '../constants/index.js'

const restaurantSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true },
    city: String,
    logoUrl: String,
    brandColor: { type: String, default: '#f0b323' },
    upiId: String,
    security: { type: String, enum: Object.values(SECURITY_MODE), default: SECURITY_MODE.BALANCED },
    status: { type: String, enum: Object.values(RESTAURANT_STATUS), default: RESTAURANT_STATUS.TRIAL },
    plan: { type: String, enum: PLANS, default: 'orders' },
    trialEndsAt: Date,
    paidUntil: Date,
    orderCounter: { type: Number, default: 0 }, // used to number orders per restaurant
    owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  },
  { timestamps: true }
)

// Can customers use this restaurant's QR right now?
restaurantSchema.methods.isServing = function () {
  if (this.status === RESTAURANT_STATUS.SUSPENDED) return false
  if (this.status === RESTAURANT_STATUS.TRIAL) return !!this.trialEndsAt && this.trialEndsAt > new Date()
  return !this.paidUntil || this.paidUntil > new Date()
}

export default mongoose.model('Restaurant', restaurantSchema)
