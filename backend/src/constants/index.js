export const ROLES = { OWNER: 'owner', AGENT: 'agent', ADMIN: 'admin' }

export const RESTAURANT_STATUS = { TRIAL: 'trial', ACTIVE: 'active', SUSPENDED: 'suspended' }
export const PLANS = ['menu', 'orders', 'premium']
export const TRIAL_DAYS = 30

// relaxed  -> no PIN, order stays "pending" until a waiter confirms it
// balanced -> table must be occupied and the customer must enter the table PIN
export const SECURITY_MODE = { RELAXED: 'relaxed', BALANCED: 'balanced' }

export const ORDER_STATUS = {
  PENDING: 'pending',
  NEW: 'new',
  PREPARING: 'preparing',
  READY: 'ready',
  COMPLETED: 'completed',
  CANCELLED: 'cancelled',
}

// Which status can move to which
export const ORDER_TRANSITIONS = {
  pending: ['new', 'cancelled'],
  new: ['preparing', 'cancelled'],
  preparing: ['ready', 'cancelled'],
  ready: ['completed'],
  completed: [],
  cancelled: [],
}

export const LEAD_STATUS = ['new', 'assigned', 'visited', 'live', 'rejected']

export const TABLE_RULES = {
  PIN_TTL_MS: 3 * 60 * 60 * 1000, // PIN valid for 3 hours
  MAX_FAILED_PINS: 5,
  LOCK_MS: 10 * 60 * 1000, // lock table for 10 minutes after too many wrong PINs
  MAX_ORDERS_PER_HOUR: 6,
}

export const SOCKET_EVENTS = {
  ORDER_NEW: 'order:new',
  ORDER_UPDATED: 'order:updated',
  ORDER_STATUS: 'order:status',
  TABLE_UPDATED: 'table:updated',
}
