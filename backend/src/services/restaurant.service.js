import crypto from 'crypto'
import Restaurant from '../models/Restaurant.js'

// "Sharma Dhaba" -> "sharma-dhaba" (adds a random suffix if already taken)
export async function generateUniqueSlug(name) {
  const base =
    name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 40) || 'restaurant'

  let slug = base
  while (await Restaurant.exists({ slug })) {
    slug = `${base}-${crypto.randomBytes(2).toString('hex')}`
  }
  return slug
}
