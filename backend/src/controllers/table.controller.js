import Restaurant from '../models/Restaurant.js'
import Table from '../models/Table.js'
import { asyncHandler } from '../utils/asyncHandler.js'
import { ApiError } from '../utils/ApiError.js'
import * as tableService from '../services/table.service.js'
import * as qrService from '../services/qr.service.js'

export const list = asyncHandler(async (req, res) => {
  res.json(await tableService.listTables(req.restaurantId))
})

export const create = asyncHandler(async (req, res) => {
  res.status(201).json(await tableService.createTables(req.restaurantId, req.body.count))
})

export const remove = asyncHandler(async (req, res) => {
  const table = await Table.findOneAndDelete({ _id: req.params.id, restaurant: req.restaurantId })
  if (!table) throw ApiError.notFound('Table not found')
  res.json({ ok: true })
})

export const occupy = asyncHandler(async (req, res) => {
  res.json(await tableService.setOccupied(req.restaurantId, req.params.id, true))
})

export const free = asyncHandler(async (req, res) => {
  res.json(await tableService.setOccupied(req.restaurantId, req.params.id, false))
})

// GET /tables/:id/qr?format=png|svg|json&download=1
// <img src> cannot send the Authorization header, so the frontend should fetch this as a blob
export const qr = asyncHandler(async (req, res) => {
  const restaurant = await Restaurant.findById(req.restaurantId)
  const table = await tableService.getTableOrThrow(req.restaurantId, req.params.id)
  const url = tableService.buildTableUrl(restaurant, table)
  const { format, download } = req.query

  if (format === 'json') {
    return res.json({ url, dataUrl: await qrService.qrToDataUrl(url) })
  }
  if (format === 'svg') {
    res.type('image/svg+xml')
    if (download) res.attachment(`table-${table.number}.svg`)
    return res.send(await qrService.qrToSvg(url))
  }
  res.type('image/png')
  if (download) res.attachment(`table-${table.number}.png`)
  res.send(await qrService.qrToPng(url))
})
