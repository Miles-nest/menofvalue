import { customers, money } from '@/data/products'
export default function AdminCustomers() {
  return (
    <main className="admin-content">
      <h1 className="display admin-title">Customers</h1>

      <div className="admin-table-wrap">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Orders</th>
              <th>Total spent</th>
              <th>Status</th>
              <th>Joined</th>
            </tr>
          </thead>

          <tbody>
            {customers.map((c) => (
              <tr key={c.email}>
                <td>
                  <b>{c.name}</b>
                </td>
                <td>{c.email}</td>
                <td>{c.orders}</td>
                <td>{money(c.spent)}</td>
                <td>
                  <span className="status">{c.status}</span>
                </td>
                <td>{c.joined}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  )
}
