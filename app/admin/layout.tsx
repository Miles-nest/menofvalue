import Link from 'next/link'
export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="admin-shell">
      {/* Sidebar */}
      <aside className="admin-sidebar">
        <Link className="wordmark" href="/">
          MEN <span>OF</span> VALUE
        </Link>

        <nav>
          <Link href="/admin">Dashboard</Link>
          <Link href="/admin/products">Products</Link>
          <Link href="/admin/orders">Orders</Link>
          <Link href="/admin/customers">Customers</Link>
          <Link href="/">← Store</Link>
        </nav>
      </aside>

      {/* Main content area */}
      <div className="admin-main">
        <header className="admin-header">
          <span className="eyebrow">Commerce workspace</span>
          <Link href="/" className="text-link">
            View store
          </Link>
        </header>

        {children}
      </div>
    </div>
  )
}
