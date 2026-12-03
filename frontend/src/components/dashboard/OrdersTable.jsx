import { useLang } from '../../i18n.jsx'

export default function OrdersTable({ orders, loading, formatMoney }) {
  const { t } = useLang()

  return (
    <div className="table-responsive">
      <table className="table align-middle">
        <thead><tr>{t('dash.head').map((heading) => <th key={heading}>{heading}</th>)}</tr></thead>
        <tbody>
          {orders?.map((order) => (
            <tr key={order._id}>
              <td>#{order.number}</td>
              <td>{t('dash.table')} {order.tableNumber}</td>
              <td>{order.items.map((item) => `${item.name} × ${item.qty}`).join(', ')}</td>
              <td>{formatMoney(order.total)}</td>
              <td>{order.status}</td>
            </tr>
          ))}
          {orders?.length === 0 && <tr><td colSpan="5" className="fine">{t('dash.emptyOrders')}</td></tr>}
          {loading && <tr><td colSpan="5" className="fine">{t('dash.loading')}</td></tr>}
        </tbody>
      </table>
    </div>
  )
}
