import crypto from 'crypto'

export const generateTableCode = () => crypto.randomBytes(6).toString('base64url') // permanent id used in QR
export const generatePin = () => String(crypto.randomInt(1000, 10000)) // 4 digits
export const generateTrackToken = () => crypto.randomBytes(16).toString('hex')
export const isObjectId = (value) => /^[a-f0-9]{24}$/i.test(String(value))
