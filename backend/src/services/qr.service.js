import QRCode from 'qrcode'

// Error correction "H" keeps the QR scannable even if the sticker gets scratched
const options = { margin: 2, errorCorrectionLevel: 'H' }

export const qrToPng = (url) => QRCode.toBuffer(url, { ...options, width: 800 })
export const qrToSvg = (url) => QRCode.toString(url, { ...options, type: 'svg' })
export const qrToDataUrl = (url) => QRCode.toDataURL(url, { ...options, width: 600 })
