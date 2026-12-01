import { money, orders } from '@/data/products'
export default function AdminOrders() {
  return (
    <main className="admin-content">
      <h1 className="display admin-title">Orders</h1>

      <div className="admin-table-wrap">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Order</th>
              <th>Customer</th>
              <th>Date</th>
              <th>Amount</th>
              <th>Payment</th>
              <th>Order status</th>
            </tr>
          </thead>

          <tbody>
            {orders.concat(orders).map((o, i) => (
              <tr key={`${o.id}-${i}`}>
                <td>
                  <b>{o.id}</b>
                </td>
                <td>{o.customer}</td>
                <td>{o.date}</td>
                <td>{money(o.amount)}</td>
                <td>
                  <span className="status">{o.payment}</span>
                </td>
                <td>{o.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  )
}