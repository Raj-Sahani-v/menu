import mongoose from 'mongoose'

const menuItemSchema = new mongoose.Schema(
  {
    restaurant: { type: mongoose.Schema.Types.ObjectId, ref: 'Restaurant', required: true, index: true },
    category: { type: String, required: true, trim: true },
    name: { type: String, required: true, trim: true },
    description: String,
    price: { type: Number, required: true, min: 0 },
    veg: { type: Boolean, default: true },
    available: { type: Boolean, default: true }, // false = "out of stock"
    imageUrl: String,
    sort: { type: Number, default: 0 },
  },
  { timestamps: true }
)

export default mongoose.model('MenuItem', menuItemSchema)
