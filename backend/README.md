# MenuQR backend

Node.js + Express + MongoDB (Mongoose) + Socket.io + QR code generation.

## Run
1. Start MongoDB (local or Atlas)
2. `cp .env.example .env` and set JWT_SECRET
3. `npm install`
4. `npm run seed` (optional: admin + demo restaurant)
5. `npm run dev` -> http://localhost:5000/api/health

## Structure
```
src/
  config/       env.js, db.js
  constants/    roles, statuses, rules (one place for magic values)
  models/       Mongoose schemas (+ small model methods)
  validators/   zod schemas for request body/query
  middlewares/  auth, validate, rate limit, table context, errors
  controllers/  thin: read req, call service/model, send res
  services/     business logic (orders, tables, auth, QR)
  routes/       URL -> middleware -> controller
  sockets/      Socket.io setup and emit helpers
  utils/        ApiError, asyncHandler, token, generators
```
Request flow: route -> middleware (auth, validate) -> controller -> service -> model

## API
Public
- POST /api/auth/register | /api/auth/login   GET /api/auth/me
- POST /api/leads
- GET  /api/public/r/:slug/t/:code            menu + branding
- POST /api/public/r/:slug/t/:code/orders     place order; paymentMethod: counter|upi
- GET  /api/public/orders/:id?token=          track order

UPI orders return a payment URI and QR image when the restaurant has a UPI ID configured. UPI payments remain unpaid until staff verify them; this API does not confirm payments with a payment provider.

Owner (Bearer token)
- GET/PUT /api/restaurant     GET /api/restaurant/stats
  - Owners can set `security` to `balanced` (require an active table and its 4-digit PIN) or `relaxed` (allow ordering without a PIN). This is stored per restaurant; no environment variable is needed.
- /api/menu        GET, POST, POST /bulk, PUT /:id, PATCH /:id/availability, DELETE /:id
- /api/tables      GET, POST {count}, DELETE /:id, POST /:id/occupy, POST /:id/free, GET /:id/qr?format=png|svg|json
- /api/orders      GET ?status=&today=1, PATCH /:id/status, PATCH /:id/paid

Admin
- /api/admin  GET /stats, GET /restaurants, PATCH /restaurants/:id, POST /restaurants/:id/impersonate, GET /leads, PATCH /leads/:id

## Socket.io
- Owner: `io(URL, { auth: { token } })` -> `order:new`, `order:updated`, `table:updated`
- Customer: `socket.emit('track', { orderId, token })` -> `order:status`
