import { io } from 'socket.io-client'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'
const SOCKET_URL = new URL(API_URL).origin

export function connectSocket(auth = {}) {
  return io(SOCKET_URL, { auth })
}
