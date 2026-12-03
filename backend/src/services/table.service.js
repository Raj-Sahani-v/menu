import Table from '../models/Table.js'
import Restaurant from '../models/Restaurant.js'
import { env } from '../config/env.js'
import { ApiError } from '../utils/ApiError.js'
import { generateTableCode } from '../utils/generators.js'
import { emitToRestaurant } from '../sockets/index.js'
import { SOCKET_EVENTS } from '../constants/index.js'

// The link that is printed inside the QR code
export const buildTableUrl = (restaurant, table) => `${env.publicUrl}/r/${restaurant.slug}/t/${table.code}`

export const toTableView = (restaurant, table) => ({ ...table.toJSON(), url: buildTableUrl(restaurant, table) })

export async function getTableOrThrow(restaurantId, tableId) {
  const table = await Table.findOne({ _id: tableId, restaurant: restaurantId })
  if (!table) throw ApiError.notFound('Table not found')
  return table
}

export async function listTables(restaurantId) {
  const restaurant = await Restaurant.findById(restaurantId)
  const tables = await Table.find({ restaurant: restaurantId }).sort({ number: 1 })
  return tables.map((table) => toTableView(restaurant, table))
}

// Creates `count` new tables, continuing from the last table number
export async function createTables(restaurantId, count) {
  const restaurant = await Restaurant.findById(restaurantId)
  const last = await Table.findOne({ restaurant: restaurantId }).sort({ number: -1 })
  const firstNumber = (last?.number || 0) + 1

  const tables = await Table.insertMany(
    Array.from({ length: count }, (_, i) => ({
      restaurant: restaurantId,
      number: firstNumber + i,
      code: generateTableCode(),
    }))
  )
  return tables.map((table) => toTableView(restaurant, table))
}

export async function setOccupied(restaurantId, tableId, occupied) {
  const table = await getTableOrThrow(restaurantId, tableId)
  occupied ? table.occupy() : table.free()
  await table.save()

  const view = toTableView(await Restaurant.findById(restaurantId), table)
  emitToRestaurant(restaurantId, SOCKET_EVENTS.TABLE_UPDATED, view)
  return view
}
