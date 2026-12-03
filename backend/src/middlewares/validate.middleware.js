import { ApiError } from '../utils/ApiError.js'
import { isObjectId } from '../utils/generators.js'

// validate(schema) checks req.body. validate(schema, 'query') checks req.query.
// On success the cleaned data replaces the original.
export const validate = (schema, source = 'body') => (req, res, next) => {
  const result = schema.safeParse(req[source])
  if (!result.success) {
    const message = result.error.issues.map((i) => `${i.path.join('.') || source}: ${i.message}`).join('; ')
    return next(ApiError.badRequest(message))
  }
  req[source] = result.data
  next()
}

export const validateObjectId = (param = 'id') => (req, res, next) =>
  isObjectId(req.params[param]) ? next() : next(ApiError.notFound())
