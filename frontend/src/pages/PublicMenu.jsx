import { useEffect, useMemo, useRef, useState } from 'react'
import { useParams } from 'react-router-dom'
import { apiRequest } from '../api.js'
import { useLang } from '../i18n.jsx'
import CartPanel from '../components/public-menu/CartPanel.jsx'
import OrderConfirmation from '../components/public-menu/OrderConfirmation.jsx'
import PublicMenuItem from '../components/public-menu/PublicMenuItem.jsx'
import { connectSocket } from '../socket.js'

export default function PublicMenu() {
  const { slug, code } = useParams()
  const { t } = useLang()
  const screenRef = useRef(null)
  const [data, setData] = useState(null)
  const [error, setError] = useState('')
  const [fullscreenError, setFullscreenError] = useState('')
  const [fullScreen, setFullScreen] = useState(false)
  const [search, setSearch] = useState('')
  const [cart, setCart] = useState({})
  const [cartError, setCartError] = useState('')
  const [paymentMethod, setPaymentMethod] = useState('counter')
  const [submitting, setSubmitting] = useState(false)
  const [order, setOrder] = useState(null)

  useEffect(() => {
    const updateFullScreen = () => {
      setFullScreen(document.fullscreenElement === screenRef.current)
    }

    document.addEventListener('fullscreenchange', updateFullScreen)
    return () => document.removeEventListener('fullscreenchange', updateFullScreen)
  }, [])

  useEffect(() => {
    let active = true
    setData(null)
    setError('')
    setSearch('')
    setCart({})
    setCartError('')
    setPaymentMethod('counter')
    setOrder(null)

    async function loadMenu() {
      try {
        const result = await apiRequest(`/public/r/${encodeURIComponent(slug)}/t/${encodeURIComponent(code)}`)
        if (active) setData(result)
      } catch (requestError) {
        if (active) setError(requestError.message)
      }
    }

    loadMenu()
    return () => { active = false }
  }, [slug, code])

  useEffect(() => {
    if (!order?.orderId || !order.trackToken) return undefined

    const socket = connectSocket()
    const onConnect = () => {
      socket.emit('track', { orderId: order.orderId, token: order.trackToken })
    }
    const onStatus = ({ status } = {}) => {
      if (typeof status === 'string') {
        setOrder((current) => current ? { ...current, status } : current)
      }
    }

    socket.on('connect', onConnect)
    socket.on('order:status', onStatus)
    return () => socket.disconnect()
  }, [order?.orderId, order?.trackToken])

  const menu = data?.menu || []
  const restaurant = data?.restaurant
  const table = data?.table
  const filteredMenu = useMemo(() => {
    const term = search.trim().toLowerCase()
    if (!term) return menu
    return menu.filter((item) =>
      [item.name, item.category, item.description].some((value) => value?.toLowerCase().includes(term))
    )
  }, [menu, search])
  const categories = [...new Set(menu.map((item) => item.category))]
  const cartItems = menu
    .filter((item) => cart[item.id] > 0)
    .map((item) => ({ item, quantity: cart[item.id] }))
  const total = cartItems.reduce((sum, entry) => sum + entry.item.price * entry.quantity, 0)

  if (error) {
    return <main className="container py-5"><div className="alert alert-danger" role="alert">{error}</div></main>
  }
  if (!data) {
    return <main className="container py-5"><p className="fine">{t('publicMenu.loading')}</p></main>
  }

  const brandColor = restaurant.brandColor || '#f0b323'

  function addItem(item) {
    const quantity = cart[item.id] || 0
    const uniqueItems = Object.values(cart).filter((value) => value > 0).length
    if (quantity >= 20) return
    if (quantity === 0 && uniqueItems >= 30) {
      setCartError(t('publicMenu.maxItems'))
      return
    }

    setCartError('')
    setCart((current) => ({ ...current, [item.id]: (current[item.id] || 0) + 1 }))
  }

  function removeItem(item) {
    setCart((current) => {
      const quantity = current[item.id] || 0
      if (quantity <= 1) {
        const next = { ...current }
        delete next[item.id]
        return next
      }
      return { ...current, [item.id]: quantity - 1 }
    })
    setCartError('')
  }

  async function toggleFullScreen() {
    setFullscreenError('')
    try {
      if (document.fullscreenElement === screenRef.current) {
        await document.exitFullscreen()
      } else if (screenRef.current?.requestFullscreen) {
        await screenRef.current.requestFullscreen()
      } else {
        setFullscreenError(t('publicMenu.fullscreenUnsupported'))
      }
    } catch {
      setFullscreenError(t('publicMenu.fullscreenFailed'))
    }
  }

  async function placeOrder(event) {
    event.preventDefault()
    setSubmitting(true)
    setCartError('')
    const form = new FormData(event.currentTarget)
    const body = {
      items: cartItems.map(({ item, quantity }) => ({ itemId: item.id, qty: quantity })),
      paymentMethod,
    }
    const pin = form.get('pin')?.toString().trim()
    const customerName = form.get('customerName')?.toString().trim()
    const customerPhone = form.get('customerPhone')?.toString().trim()
    const note = form.get('note')?.toString().trim()
    if (pin) body.pin = pin
    if (customerName) body.customerName = customerName
    if (customerPhone) body.customerPhone = customerPhone
    if (note) body.note = note

    try {
      const result = await apiRequest(`/public/r/${encodeURIComponent(slug)}/t/${encodeURIComponent(code)}/orders`, {
        method: 'POST',
        body,
      })
      setOrder(result)
      setCart({})
    } catch (requestError) {
      setCartError(requestError.message)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <main ref={screenRef} className="public-menu py-4 py-md-5" style={{ '--brand-color': brandColor }}>
      <div className="container">
        <div className="d-flex justify-content-end mb-3">
          <button
            className="btn btn-outline-ink public-menu-fullscreen-toggle"
            type="button"
            onClick={toggleFullScreen}
          >
            {fullScreen ? t('publicMenu.exitFullScreen') : t('publicMenu.fullScreen')}
          </button>
        </div>
        {fullscreenError && <div className="alert alert-warning" role="alert">{fullscreenError}</div>}
        <header className="text-center mb-4">
          {restaurant.logoUrl && (
            <img
              className="public-menu-logo mb-3"
              src={restaurant.logoUrl}
              alt={`${restaurant.name} logo`}
            />
          )}
          <h1 className="mb-2">{restaurant.name}</h1>
          <p className="fine mb-0">{t('publicMenu.table')} {table.number}</p>
        </header>

        {restaurant.needsPin && !table.occupied && (
          <div className="alert alert-info" role="status">{t('publicMenu.tableInactive')}</div>
        )}
        <div className="row g-4 align-items-start">
          <section className="col-lg-8" aria-label={t('publicMenu.menu')}>
            {categories.length > 1 && (
              <nav className="public-menu-categories d-flex gap-2 mb-3" aria-label={t('publicMenu.categories')}>
                {categories.map((category, index) => (
                  <a className="btn btn-sm btn-outline-ink text-nowrap" href={`#menu-category-${index}`} key={category}>
                    {category}
                  </a>
                ))}
              </nav>
            )}
            <div className="mb-4">
              <label className="visually-hidden" htmlFor="public-menu-search">{t('publicMenu.search')}</label>
              <input
                className="form-control form-control-lg"
                id="public-menu-search"
                type="search"
                placeholder={t('publicMenu.search')}
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />
            </div>
            {menu.length === 0 && <p className="text-center fine">{t('publicMenu.empty')}</p>}
            {menu.length > 0 && filteredMenu.length === 0 && <p className="fine">{t('publicMenu.noResults')}</p>}
            {categories.map((category, index) => {
              const categoryItems = filteredMenu.filter((item) => item.category === category)
              if (!categoryItems.length) return null

              return (
                <section className="mb-5" id={`menu-category-${index}`} key={category}>
                  <h2 className="dash-h2 mb-3">{category}</h2>
                  <div className="row g-3">
                    {categoryItems.map((item) => (
                      <div className="col-md-6" key={item.id}>
                        <PublicMenuItem
                          item={item}
                          brandColor={brandColor}
                          quantity={cart[item.id] || 0}
                          disabled={submitting}
                          onAdd={() => addItem(item)}
                          onRemove={() => removeItem(item)}
                        />
                      </div>
                    ))}
                  </div>
                </section>
              )
            })}
          </section>

          <aside className="col-lg-4">
            {order ? (
              <OrderConfirmation order={order} onNewOrder={() => {
                setOrder(null)
                setPaymentMethod('counter')
                setCartError('')
              }} />
            ) : (
              <CartPanel
                cartItems={cartItems}
                total={total}
                needsPin={restaurant.needsPin}
                tableActive={table.occupied}
                upiId={restaurant.upiId}
                paymentMethod={paymentMethod}
                submitting={submitting}
                error={cartError}
                onAdd={addItem}
                onRemove={removeItem}
                onPaymentMethodChange={setPaymentMethod}
                onSubmit={placeOrder}
              />
            )}
          </aside>
        </div>
      </div>
    </main>
  )
}
