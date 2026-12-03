import mongoose from 'mongoose'
import { ORDER_STATUS } from '../constants/index.js'

const orderItemSchema = new mongoose.Schema(
  {
    item: { type: mongoose.Schema.Types.ObjectId, ref: 'MenuItem' },
    // name and price are copied so old orders stay correct after menu changes
    name: String,
    price: Number,
    qty: Number,
    note: String,
  },
  { _id: false }
)

const orderSchema = new mongoose.Schema(
  {
    restaurant: { type: mongoose.Schema.Types.ObjectId, ref: 'Restaurant', required: true },
    number: { type: Number, required: true },
    table: { type: mongoose.Schema.Types.ObjectId, ref: 'Table' },
    tableNumber: Number,
    items: [orderItemSchema],
    total: { type: Number, required: true },
    status: { type: String, enum: Object.values(ORDER_STATUS), default: ORDER_STATUS.NEW },
    note: String,
    customerName: String,
    customerPhone: String,
    paymentMethod: { type: String, enum: ['counter', 'upi'], default: 'counter' },
    paymentStatus: { type: String, enum: ['unpaid', 'paid'], default: 'unpaid' },
    trackToken: { type: String, required: true }, // lets the customer view only their own order
  },
  {
    timestamps: true,
    toJSON: {
      // trackToken is a customer secret, never send it to the dashboard
      transform: (doc, ret) => {
        delete ret.trackToken
        return ret
      },
    },
  }
)

orderSchema.index({ restaurant: 1, createdAt: -1 })
orderSchema.index({ table: 1, createdAt: -1 })

export default mongoose.model('Order', orderSchema)
