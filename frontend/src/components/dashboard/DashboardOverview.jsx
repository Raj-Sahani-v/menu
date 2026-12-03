import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ApiError, apiRequest, clearAuthToken, getAuthToken } from '../../api.js'
import { useLang } from '../../i18n.jsx'
import { connectSocket } from '../../socket.js'
import DashboardStats from './DashboardStats.jsx'
import OrdersTable from './OrdersTable.jsx'

function upsertOrder(orders, order) {
  const updated = orders.some((item) => item._id === order._id)
    ? orders.map((item) => item._id === order._id ? order : item)
    : [order, ...orders]

  return updated
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 200)
}

function mergeOrders(serverOrders, liveOrders = []) {
  const byId = new Map(serverOrders.map((order) => [order._id, order]))
  for (const order of liveOrders) byId.set(order._id, order)
  return [...byId.values()]
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 200)
}

export default function DashboardOverview() {
  const { t } = useLang()
  const navigate = useNavigate()
  const [data, setData] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true
    const socket = connectSocket({ token: getAuthToken() })
    const onNewOrder = (order) => {
      if (!order?._id) return
      setData((current) => ({
        ...(current || {}),
        orders: upsertOrder(current?.orders || [], order),
      }))
    }
    const onUpdatedOrder = (order) => {
      if (!order?._id) return
      setData((current) => {
        if (!current?.orders?.some((item) => item._id === order._id)) return current
        return { ...current, orders: upsertOrder(current.orders, order) }
      })
    }
    socket.on('order:new', onNewOrder)
    socket.on('order:updated', onUpdatedOrder)

    async function loadDashboard() {
      try {
        const [stats, orders] = await Promise.all([
          apiRequest('/restaurant/stats'),
          apiRequest('/orders?today=1'),
        ])
        if (active) {
          setData((current) => ({
            stats,
            orders: mergeOrders(orders, current?.orders),
          }))
        }
      } catch (requestError) {
        if (!active) return
        if (requestError instanceof ApiError && requestError.status === 401) {
          clearAuthToken()
          navigate('/login', { replace: true })
          return
        }
        setError(requestError.message)
      }
    }

    loadDashboard()
    return () => {
      active = false
      socket.disconnect()
    }
  }, [navigate])

  const formatMoney = (amount) => new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount || 0)

  return (
    <>
      <h1 className="dash-h">{t('dash.links')[0]}</h1>
      {error && <div className="alert alert-danger" role="alert">{error}</div>}
      <DashboardStats stats={data?.stats} />
      <h2 className="dash-h2">{t('dash.current')}</h2>
      <OrdersTable orders={data?.orders} loading={!data && !error} formatMoney={formatMoney} />
      <p className="fine">{t('dash.note')}</p>
    </>
  )
}
