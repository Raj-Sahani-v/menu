import 'dotenv/config'

// "Today's sales" should follow Indian time
process.env.TZ = process.env.TZ || 'Asia/Kolkata'

if (!process.env.JWT_SECRET || process.env.JWT_SECRET.length < 16) {
  throw new Error('JWT_SECRET is missing or too short (min 16 characters). Check your .env file')
}

const clientUrl = process.env.CLIENT_URL || 'http://localhost:5173'

export const env = {
  port: Number(process.env.PORT) || 5000,
  mongoUri: process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/menuqr',
  jwtSecret: process.env.JWT_SECRET,
  jwtExpiresIn: '7d',
  clientUrl,
  // Domain that gets printed inside QR codes. Keep it permanent.
  publicUrl: (process.env.PUBLIC_URL || clientUrl).replace(/\/$/, ''),
}
