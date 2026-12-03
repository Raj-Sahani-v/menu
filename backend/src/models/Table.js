import mongoose from 'mongoose'
import { TABLE_RULES } from '../constants/index.js'
import { generatePin } from '../utils/generators.js'

const tableSchema = new mongoose.Schema(
  {
    restaurant: { type: mongoose.Schema.Types.ObjectId, ref: 'Restaurant', required: true },
    number: { type: Number, required: true },
    code: { type: String, required: true, unique: true }, // goes into the QR, never changes
    occupied: { type: Boolean, default: false },
    pin: String,
    pinExpiresAt: Date,
    failedPins: { type: Number, default: 0 },
    lockedUntil: Date,
  },
  { timestamps: true }
)

tableSchema.index({ restaurant: 1, number: 1 }, { unique: true })

tableSchema.methods.isLocked = function () {
  return !!this.lockedUntil && this.lockedUntil > new Date()
}

tableSchema.methods.hasValidPin = function (pin) {
  return !!pin && !!this.pin && this.pinExpiresAt > new Date() && this.pin === pin
}

tableSchema.methods.registerFailedPin = function () {
  this.failedPins += 1
  if (this.failedPins >= TABLE_RULES.MAX_FAILED_PINS) {
    this.lockedUntil = new Date(Date.now() + TABLE_RULES.LOCK_MS)
    this.failedPins = 0
  }
}

// Waiter marks the table occupied -> new PIN
tableSchema.methods.occupy = function () {
  this.occupied = true
  this.pin = generatePin()
  this.pinExpiresAt = new Date(Date.now() + TABLE_RULES.PIN_TTL_MS)
  this.failedPins = 0
  this.lockedUntil = null
}

// Customer left (or PIN leaked) -> PIN dies immediately
tableSchema.methods.free = function () {
  this.occupied = false
  this.pin = null
  this.pinExpiresAt = null
  this.failedPins = 0
  this.lockedUntil = null
}

export default mongoose.model('Table', tableSchema)
