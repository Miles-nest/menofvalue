import { money, orders, sales, topProducts } from '@/data/products'
export default function AdminPage() {
  return (
    <main className="admin-content">
      <h1 className="display admin-title">Dashboard</h1>

      {/* Stat cards */}
      <div className="stats-grid">
        <div className="stat-card">
          <span>Total sales</span>
          <strong>{money(18420)}</strong>
          <small className="muted">+12.8% this month</small>
        </div>

        <div className="stat-card">
          <span>Orders</span>
          <strong>128</strong>
          <small className="muted">+8.4% this month</small>
        </div>

        <div className="stat-card">
          <span>Products</span>
          <strong>24</strong>
          <small className="muted">3 low in stock</small>
        </div>

        <div className="stat-card">
          <span>Customers</span>
          <strong>486</strong>
          <small className="muted">+24 this month</small>
        </div>
      </div>

      {/* Sales chart + top products */}
      <div className="admin-grid">
        <section className="admin-panel">
          <h2>Sales overview</h2>
          <div className="chart">
            {sales.map((value, index) => (
              <div
                className="bar"
                key={index}
                style={{ height: `${value / 1.3}%` }}
                title={`Week ${index + 1}: $${value}k`}
              />
            ))}
          </div>
        </section>

        <section className="admin-panel">
          <h2>Top products</h2>
          {topProducts.map((product) => (
            <div
              className="product-meta-row"
              style={{ padding: '10px 0', borderBottom: '1px solid var(--border)' }}
              key={product.id}
            >
              <span>
                {product.name}
                <small className="muted" style={{ display: 'block' }}>
                  {product.sold} units
                </small>
              </span>
              <b>{money(product.revenue)}</b>
            </div>
          ))}
        </section>
      </div>

      {/* Recent orders table */}
      <section className="admin-panel admin-table-wrap">
        <h2>Recent orders</h2>
        <table className="admin-table">
          <thead>
            <tr>
              <th>Order</th>
              <th>Customer</th>
              <th>Date</th>
              <th>Amount</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {orders.map((order) => (
              <tr key={order.id}>
                <td>{order.id}</td>
                <td>{order.customer}</td>
                <td>{order.date}</td>
                <td>{money(order.amount)}</td>
                <td>
                  <span className="status">{order.status}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </main>
  )
}
