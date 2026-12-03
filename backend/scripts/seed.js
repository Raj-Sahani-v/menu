// npm run seed -> creates an admin account and a demo restaurant for testing
import bcrypt from 'bcryptjs'
import mongoose from 'mongoose'
import { env } from '../src/config/env.js'
import { connectDB } from '../src/config/db.js'
import User from '../src/models/User.js'
import Restaurant from '../src/models/Restaurant.js'
import Table from '../src/models/Table.js'
import MenuItem from '../src/models/MenuItem.js'
import { generateTableCode } from '../src/utils/generators.js'

await connectDB()

const adminPhone = process.env.ADMIN_PHONE || '9000000000'
if (!(await User.exists({ phone: adminPhone }))) {
  await User.create({
    name: 'Admin',
    phone: adminPhone,
    role: 'admin',
    passwordHash: await bcrypt.hash(process.env.ADMIN_PASSWORD || 'ChangeMe123', 10),
  })
  console.log('Admin created:', adminPhone)
}

if (!(await Restaurant.exists({ slug: 'demo-dhaba' }))) {
  const restaurant = await Restaurant.create({
    name: 'Demo Dhaba',
    slug: 'demo-dhaba',
    city: 'Lucknow',
    trialEndsAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
  })
  const owner = await User.create({
    name: 'Demo Owner',
    phone: '9999999999',
    role: 'owner',
    restaurant: restaurant._id,
    passwordHash: await bcrypt.hash('demo12345', 10),
  })
  restaurant.owner = owner._id
  await restaurant.save()

  const tables = await Table.insertMany(
    [1, 2, 3].map((number) => ({ restaurant: restaurant._id, number, code: generateTableCode() }))
  )
  await MenuItem.insertMany(
    [
      ['Starters', 'Paneer Tikka', 220, true],
      ['Starters', 'Chicken Tikka', 260, false],
      ['Main Course', 'Dal Makhani', 180, true],
      ['Main Course', 'Butter Naan', 40, true],
      ['Drinks', 'Masala Chai', 20, true],
    ].map(([category, name, price, veg]) => ({ restaurant: restaurant._id, category, name, price, veg }))
  )

  console.log('Demo owner login: 9999999999 / demo12345')
  tables.forEach((t) => console.log(`Table ${t.number}: ${env.publicUrl}/r/demo-dhaba/t/${t.code}`))
}

await mongoose.disconnect()
