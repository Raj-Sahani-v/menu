import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ApiError, apiRequest, clearAuthToken, getAuthToken } from '../../api.js'
import { useLang } from '../../i18n.jsx'
import { connectSocket } from '../../socket.js'

const nextStatuses = {
  pending: ['new', 'cancelled'],
  new: ['preparing', 'cancelled'],
  preparing: ['ready', 'cancelled'],
  ready: ['completed'],
  completed: [],
  cancelled: [],
}

function sortOrders(orders) {
  return orders.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
}

function upsertOrder(orders, order) {
  const updated = orders.some((item) => item._id === order._id)
    ? orders.map((item) => item._id === order._id ? order : item)
    : [order, ...orders]
  return sortOrders(updated).slice(0, 200)
}

function mergeOrders(serverOrders, liveOrders) {
  const byId = new Map(serverOrders.map((order) => [order._id, order]))
  for (const order of liveOrders) byId.set(order._id, order)
  return sortOrders([...byId.values()]).slice(0, 200)
}

export default function LiveOrders() {
  const { t } = useLang()
  const navigate = useNavigate()
  const screenRef = useRef(null)
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [connected, setConnected] = useState(false)
  const [fullScreen, setFullScreen] = useState(false)
  const [busyOrderId, setBusyOrderId] = useState('')
  const [error, setError] = useState('')

  useEffect(() => {
    const updateFullScreen = () => {
      setFullScreen(document.fullscreenElement === screenRef.current)
    }

    document.addEventListener('fullscreenchange', updateFullScreen)
    return () => document.removeEventListener('fullscreenchange', updateFullScreen)
  }, [])

  useEffect(() => {
    let active = true
    const socket = connectSocket({ token: getAuthToken() })
    const onNewOrder = (order) => {
      if (order?._id) setOrders((current) => upsertOrder(current, order))
    }
    const onUpdatedOrder = (order) => {
      if (order?._id) setOrders((current) => upsertOrder(current, order))
    }
    const onConnect = () => setConnected(true)
    const onDisconnect = () => setConnected(false)

    socket.on('order:new', onNewOrder)
    socket.on('order:updated', onUpdatedOrder)
    socket.on('connect', onConnect)
    socket.on('disconnect', onDisconnect)

    async function loadOrders() {
      try {
        const result = await apiRequest('/orders')
        if (active) setOrders((current) => mergeOrders(result, current))
      } catch (requestError) {
        if (!active) return
        if (requestError instanceof ApiError && requestError.status === 401) {
          clearAuthToken()
          navigate('/login')
          return
        }
        setError(requestError.message)
      } finally {
        if (active) setLoading(false)
      }
    }

    loadOrders()
    return () => {
      active = false
      socket.disconnect()
    }
  }, [navigate])

  async function changeStatus(orderId, status) {
    setBusyOrderId(orderId)
    setError('')
    try {
      const updatedOrder = await apiRequest(`/orders/${orderId}/status`, {
        method: 'PATCH',
        body: { status },
      })
      setOrders((current) => upsertOrder(current, updatedOrder))
    } catch (requestError) {
      setError(requestError.message)
    } finally {
      setBusyOrderId('')
    }
  }

  async function toggleFullScreen() {
    setError('')
    try {
      if (document.fullscreenElement === screenRef.current) {
        await document.exitFullscreen()
      } else if (screenRef.current?.requestFullscreen) {
        await screenRef.current.requestFullscreen()
      } else {
        setError(t('liveOrders.fullscreenUnsupported'))
      }
    } catch {
      setError(t('liveOrders.fullscreenFailed'))
    }
  }

  const formatMoney = (amount) => new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount || 0)
  const statusLabels = t('liveOrders.status')
  const actionLabels = t('liveOrders.actions')

  return (
    <div className="live-orders" ref={screenRef}>
      <div className="d-flex flex-wrap justify-content-between align-items-start gap-2">
        <div>
          <h1 className="dash-h">{t('dash.links')[1]}</h1>
          <p className="fine">{t('liveOrders.description')}</p>
        </div>
        <div className="d-flex flex-wrap align-items-center gap-2">
          <span className={`badge ${connected ? 'text-bg-success' : 'text-bg-secondary'}`} role="status">
            {connected ? t('liveOrders.connected') : t('liveOrders.reconnecting')}
          </span>
          <button className="btn btn-ink" type="button" onClick={toggleFullScreen}>
            {fullScreen ? t('liveOrders.exitFullScreen') : t('liveOrders.fullScreen')}
          </button>
        </div>
      </div>
      {error && <div className="alert alert-danger" role="alert">{error}</div>}
      <div className="table-responsive">
        <table className="table align-middle">
          <thead>
            <tr>
              {t('dash.head').map((heading) => <th key={heading}>{heading}</th>)}
              <th>{t('liveOrders.actionsHeading')}</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr key={order._id}>
                <td>#{order.number}</td>
                <td>{t('dash.table')} {order.tableNumber}</td>
                <td>
                  {order.items.map((item) => `${item.name} × ${item.qty}`).join(', ')}
                  {order.note && <div className="fine">{order.note}</div>}
                </td>
                <td>{formatMoney(order.total)}</td>
                <td>{statusLabels[order.status] || order.status}</td>
                <td>
                  <div className="d-flex flex-wrap gap-2">
                    {nextStatuses[order.status]?.map((status) => (
                      <button
                        className={`btn btn-sm ${status === 'cancelled' ? 'btn-outline-danger' : 'btn-outline-ink'}`}
                        key={status}
                        type="button"
                        disabled={busyOrderId === order._id}
                        onClick={() => changeStatus(order._id, status)}
                      >
                        {busyOrderId === order._id ? t('liveOrders.updating') : actionLabels[status]}
                      </button>
                    ))}
                  </div>
                </td>
              </tr>
            ))}
            {!loading && orders.length === 0 && (
              <tr><td colSpan="6" className="fine">{t('liveOrders.noOrders')}</td></tr>
            )}
            {loading && <tr><td colSpan="6" className="fine">{t('dash.loading')}</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  )
}
