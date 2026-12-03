// Throw this from anywhere. The error middleware turns it into a JSON response.
export class ApiError extends Error {
  constructor(statusCode, message, code) {
    super(message)
    this.statusCode = statusCode
    this.code = code
  }

  static badRequest(message, code) { return new ApiError(400, message, code) }
  static unauthorized(message = 'Please log in', code) { return new ApiError(401, message, code) }
  static forbidden(message = 'Not allowed', code) { return new ApiError(403, message, code) }
  static notFound(message = 'Not found', code) { return new ApiError(404, message, code) }
  static conflict(message, code) { return new ApiError(409, message, code) }
  static tooMany(message, code) { return new ApiError(429, message, code) }
}
