'use client'
import { useMemo, useState } from 'react'
import { money, products } from '@/data/products'
export default function AdminProducts() {
  const [query, setQuery] = useState('')
  const [items, setItems] = useState(products)

  const filtered = useMemo(
    () =>
      items.filter((p) =>
        `${p.name} ${p.category}`.toLowerCase().includes(query.toLowerCase())
      ),
    [items, query]
  )

  return (
    <main className="admin-content">
      <h1 className="display admin-title">Products</h1>

      {/* Toolbar: search + add */}
      <div className="admin-toolbar">
        <input
          className="search"
          placeholder="Search products"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />

        <button
          className="button button-primary"
          onClick={() =>
            setItems([
              ...items,
              {
                ...products[0],
                id: `new-${Date.now()}`,
                name: 'New considered piece',
              },
            ])
          }
        >
          Add product
        </button>
      </div>

      {/* Products table */}
      <div className="admin-table-wrap">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Product</th>
              <th>Category</th>
              <th>Price</th>
              <th>Stock</th>
              <th>Status</th>
              <th></th>
            </tr>
          </thead>

          <tbody>
            {filtered.map((p) => (
              <tr key={p.id}>
                <td>
                  <b>{p.name}</b>
                </td>
                <td>{p.category}</td>
                <td>{money(p.price)}</td>
                <td>{p.stock}</td>
                <td>
                  <span className="status">
                    {p.stock > 5 ? 'Active' : 'Low stock'}
                  </span>
                </td>
                <td>
                  <button
                    className="text-link"
                    onClick={() =>
                      setItems(items.filter((item) => item.id !== p.id))
                    }
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  )
}
